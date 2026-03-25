import { useEffect, useState } from "react";
import Card from "../Card";
import Input from "../Input";
import TextArea from "../TextArea";
import Button from "../Button";
import { productsService } from "../../services/productsService";
import { authService } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import "./CreateProduct.css";

export default function CreateProduct({ onSuccess }) {
  const user = authService.getCurrentUser();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: "",
    category: "",
    status: "Active",
    isFeatured: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }
    if (user.role !== "Admin") {
      alert("Access denied. Admins only.");
      navigate("/");
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "isFeatured") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    if (!formData.name || formData.name.trim() === "") {
      setErrors((prev) => ({
        ...prev,
        name: "Product name is required!",
      }));
      return;
    }

    if (!formData.price || formData.price === "") {
      setErrors((prev) => ({
        ...prev,
        price: "Product price is required!",
      }));
      return;
    }

    setLoading();
    try {
      const token = localStorage.getItem("token"); // auto grab token
      if (!token) throw new Error("No auth token found. Please log in again.");

      const productData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      await productsService.create(productData, token);

      if (onSuccess) {
        alert("Product successfully created!");

        setFormData({
          name: "",
          description: "",
          price: "",
          stock: "",
          image: "",
          category: "",
          status: "Active",
          isFeatured: false,
        });

        onSuccess();
      }
    } catch (error) {
      setErrors({ message: error.message });
    } finally {
      setLoading();
    }
  };

  return (
    <Card title="Create Product">
      <form onSubmit={handleSubmit} className="create-form">
        <Input
          label="Image URL"
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          error={errors.image}
          placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
        />

        <Input
          label="Name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Enter product name"
          required
        />

        <TextArea
          label="Description"
          name="description"
          rows={4}
          cols={43}
          style={{ resize: "none" }}
          value={formData.description}
          onChange={handleChange}
          error={errors.description}
          placeholder="Enter product description"
          className="description"
        >
          {formData.description}
        </TextArea>

        <div className="field-group">
          <Input
            label="Price"
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            error={errors.price}
            placeholder="Enter product price"
            required
          />

          <Input
            label="Stock"
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            error={errors.stock}
            placeholder="Enter product stock"
            required
          />
        </div>

        <div className="field-group">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              className="combo-box"
              value={formData.category}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            >
              <option value="">Select a category</option>
              <option value="Bread">Bread</option>
              <option value="Cakes">Cakes</option>
              <option value="Pastries">Pastries</option>
              <option value="Cookies">Cookies</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              className="combo-box"
              value={formData.status}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div
          className="form-group"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <input
            type="checkbox"
            id="isFeatured"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleChange}
            style={{ width: "20px", height: "20px" }}
          />
          <label htmlFor="isFeatured" style={{ margin: 0, fontSize: "14px" }}>
            Mark as Featured Product
          </label>
        </div>

        <Button type="submit" loading={!!loading}>
          Create Product
        </Button>
      </form>
    </Card>
  );
}

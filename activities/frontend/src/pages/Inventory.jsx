import { use, useState } from "react";
import Card from "../components/Card";
import Input from "../components/Input";
import TextArea from "../components/TextArea";
import Button from "../components/Button";
import { inventoryService } from "../services/inventoryService";
import "./Login.css";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Inventory() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();

  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    // element
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await inventoryService.create(formData);
      console.log(response);
    } catch (error) {
      setErrors({ message: error.message });
    }
  };

  useEffect(() => {
    console.log();
    if (!user) {
      navigate("/login");
    }
    return () => {
      console.log(["formData", formData]);
    }; // unmounting
  }, []); //mounting

  useEffect(() => {
    console.log(["formData", formData]);
  }, ["—"]); //updating

  return (
    <Card title="Create Product">
      <form onSubmit={handleSubmit} className="login-form">
        <Input
          label="Name"
          type="text"
          name="name"
          value={formData.name ?? ""}
          onChange={handleChange}
          error={errors.name}
          placeholder="Enter product name"
          required
        />
        <Input
          label="Slug"
          type="text"
          name="slug"
          value={formData.slug ?? ""}
          onChange={handleChange}
          error={errors.slug}
          disabled
        />
        <TextArea
          label="Description"
          name="description"
          rows={10}
          cols={43}
          style={{ resize: "none" }}
          onChange={handleChange}
          error={errors.description}
        >
          {formData.description}
        </TextArea>
        <Input
          label="Price"
          type="number"
          name="price"
          value={formData.price ?? ""}
          onChange={handleChange}
          error={errors.price}
          required
        />

        <Button type="submit" loading={loading}>
          Submit
        </Button>
      </form>
    </Card>
  );
}

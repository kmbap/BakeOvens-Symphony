import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { productsService } from "../../services/productsService";
import { useCart } from "../../contexts/CartContext";
import { useAuth } from "../../contexts/AuthContext";
import Modal from "../Modal";
import "./ProductList.css";
import Button from "../Button";
import CreateProduct from "./CreateProduct";
import UpdateProduct from "./UpdateProduct";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const openEditModal = (product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };
  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedProduct(null);
  };

  const { isAuthenticated, isAdmin } = useAuth();

  const { addToCart } = useCart();

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    limit: 10,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  useEffect(() => {
    fetchProducts();
  }, [pagination.currentPage, filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await productsService.getAll({
        page: pagination.currentPage,
        limit: 10,
        category: filters.category,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      });

      setProducts(result.products);
      setPagination((prev) => ({
        ...prev,
        currentPage: result.pagination.currentPage,
        totalPages: result.pagination.totalPages,
        totalProducts: result.pagination.totalProducts,
        limit: result.pagination.limit,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination((prev) => ({
        ...prev,
        currentPage: newPage,
      }));
    }
  };

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found.");

      await productsService.delete(productId, token);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditSuccess = () => {
    closeEditModal();
    fetchProducts();
  };

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">
        {isAdmin ? "Inventory" : "Products"}
      </h2>

      {/* Filter and Sort Controls */}
      <div className="product-filters">
        <div className="filter-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            <option value="Bread">Bread</option>
            <option value="Cakes">Cakes</option>
            <option value="Pastries">Pastries</option>
            <option value="Cookies">Cookies</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sortBy">Sort By:</label>
          <select
            id="sortBy"
            name="sortBy"
            value={filters.sortBy}
            onChange={handleFilterChange}
          >
            <option value="createdAt">Date Added</option>
            <option value="price">Price</option>
            <option value="name">Name</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sortOrder">Order:</label>
          <select
            id="sortOrder"
            name="sortOrder"
            value={filters.sortOrder}
            onChange={handleFilterChange}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {isAdmin && (
          <Button className="btn-add-product" onClick={openModal}>
            Add Product
          </Button>
        )}
      </div>

      {/* Loading State */}
      {loading && <div className="loading">Loading products...</div>}

      {/* Products Grid */}
      {!loading && products.length === 0 && (
        <div className="no-products">No products found.</div>
      )}

      {!loading && products.length > 0 && (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product._id} className="product-card">
                {/* Product Image */}
                <div className="product-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                  {isAdmin && (
                    <div className="overlay-button-group">
                      <Button
                        className="delete-icon-btn"
                        onClick={() => handleDelete(product._id)}
                        title="Delete Product"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 -960 960 960"
                        >
                          <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                        </svg>
                      </Button>
                      <Button
                        className="edit-icon-btn"
                        onClick={() => openEditModal(product)}
                        title="Edit Product"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 -960 960 960"
                        >
                          <path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                        </svg>
                      </Button>
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="product-info">
                  <div className="product-header">
                    <span className="product-name-container">
                      <h3>{product.name}</h3>
                    </span>
                    <span className="product-stock">
                      {product.stock} piece/s
                    </span>
                  </div>
                  <p className="product-description">
                    {product.description || "No description available"}
                  </p>
                  <div className="product-meta">
                    <span className="product-price">${product.price}</span>
                    <span className="product-category">{product.category}</span>
                  </div>
                  {isAuthenticated && !isAdmin && (
                    <Button
                      type="button"
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages !== 1 && (
            <div className="pagination">
              <Button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
              >
                Previous
              </Button>

              <span className="page-info">
                Page {pagination.currentPage} of {pagination.totalPages} | ({" "}
                {pagination.totalProducts} products)
              </span>

              <Button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      <Modal open={isModalOpen} onClose={closeModal}>
        <CreateProduct
          onSuccess={() => {
            closeModal();
            fetchProducts();
          }}
        />
      </Modal>

      <Modal open={isEditModalOpen} onClose={closeEditModal}>
        <UpdateProduct
          product={selectedProduct}
          onSuccess={handleEditSuccess}
        />
      </Modal>
    </div>
  );
}

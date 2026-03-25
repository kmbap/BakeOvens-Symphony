import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { productsService } from "../../services/productsService";
import "./FeaturedProducts.css";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);

      const result = await productsService.getFeatured();

      setProducts(result.products);
    } catch (err) {
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = (product) => {
    navigate(`/products?category=${product.category}`);
  };

  return (
    <div>
      {!loading && products.length === 0 && <></>}

      {!loading && products.length > 0 && (
        <>
          <h2 className="features-title">featured products.</h2>
          <hr
            style={{
              border: "none",
              height: "1px",
              backgroundColor: "var(--primary-brown)",
            }}
          />

          <div className="features-grid">
            {products.map((product) => (
              <div
                key={product._id}
                className="feature-card"
                onClick={() => handleClick(product)}
              >
                <div>
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="feature-img"
                    />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                <div className="feature-overlay">
                  <span className="feature-overlay-title">{product.name}</span>
                  <span className="feature-overlay-text">
                    {product.description || "Click to view products"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

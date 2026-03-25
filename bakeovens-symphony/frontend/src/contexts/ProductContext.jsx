import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { productsService } from "../services/productsService";

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (params = {}) => {
    try {
      setLoading(true);
      const data = await productsService.getAll(params);

      const productList = data.products || data;

      setProducts(productList);
    } catch (error) {
      console.error("Fetch products error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      const data = await productsService.getFeatured();
      setFeaturedProducts(data.products || data);
    } catch (error) {
      console.error("Fetch featured error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (productData, token) => {
    try {
      const newProduct = await productsService.create(productData, token);

      setProducts((prev) => [newProduct, ...prev]);

      if (newProduct.isFeatured) {
        setFeaturedProducts((prev) => [newProduct, ...prev]);
      }

      return newProduct;
    } catch (error) {
      console.error("Create product error:", error.message);
      throw error;
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      const updated = await productsService.update(productData, id);

      setProducts((prev) => prev.map((p) => (p._id === id ? updated : p)));

      setFeaturedProducts((prev) =>
        prev.map((p) => (p._id === id ? updated : p)),
      );

      return updated;
    } catch (error) {
      console.error("Update product error:", error.message);
      throw error;
    }
  };

  const toggleFeatured = async (product) => {
    try {
      const updated = await updateProduct(product._id, {
        ...product,
        isFeatured: !product.isFeatured,
      });

      return updated;
    } catch (error) {
      console.error("Toggle featured error:", error.message);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      return await updateProduct(id, { status });
    } catch (error) {
      console.error("Update status error:", error.message);
    }
  };

  const updateStock = async (id, stock) => {
    try {
      return await updateProduct(id, { stock });
    } catch (error) {
      console.error("Update stock error:", error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchFeaturedProducts();

    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      products,
      featuredProducts,
      loading,

      fetchProducts,
      fetchFeaturedProducts,

      createProduct,
      updateProduct,

      toggleFeatured,
      updateStatus,
      updateStock,
    }),
    [products, featuredProducts, loading],
  );

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};

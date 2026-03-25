import { useState, useEffect } from "react";
import { orderService } from "../../services/orderService";
import { authService } from "../../services/authService";
import { useAuth } from "../../contexts/AuthContext";
import "./OrderList.css";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  const { isAdmin } = useAuth();

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalOrders: 0,
    limit: 10,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    userId: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  useEffect(() => {
    fetchOrders();
  }, [
    isAdmin,
    pagination.currentPage,
    filters.userId,
    filters.sortBy,
    filters.sortOrder,
  ]);

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      let result;
      if (isAdmin) {
        result = await orderService.getAll(token);
      } else {
        result = await orderService.getMyOrders(token);
      }

      let filteredOrders = result.orders || result.data || result;

      if (isAdmin && filters.userId) {
        filteredOrders = filteredOrders.filter((order) => {
          const orderUserId =
            typeof order.userId === "object"
              ? order.userId._id.toString()
              : order.userId;
          return orderUserId === filters.userId;
        });
      }

      if (filters.sortBy === "createdAt") {
        filteredOrders.sort((a, b) => {
          const dateA = new Date(a.createdAt);
          const dateB = new Date(b.createdAt);
          return filters.sortOrder === "desc" ? dateB - dateA : dateA - dateB;
        });
      } else if (filters.sortBy === "totalAmount") {
        filteredOrders.sort((a, b) => {
          const priceA = a.totalAmount || 0;
          const priceB = b.totalAmount || 0;
          return filters.sortOrder === "desc"
            ? priceB - priceA
            : priceA - priceB;
        });
      }

      const totalOrders = filteredOrders.length;
      const totalPages = Math.ceil(totalOrders / pagination.limit);
      const startIndex = (pagination.currentPage - 1) * pagination.limit;
      const paginatedOrders = filteredOrders.slice(
        startIndex,
        startIndex + pagination.limit,
      );

      setOrders(paginatedOrders);
      setPagination((prev) => ({
        ...prev,
        totalPages,
        totalOrders,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const result = await authService.getAllUsers(token);
      setUsers(result.data || result);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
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

  return (
    <div className="order-list-container">
      <h2 className="order-list-title">
        {isAdmin ? "All Orders" : "My Orders"}
      </h2>

      <div className="order-filters">
        {isAdmin && (
          <div className="filter-group">
            <label htmlFor="userId">Filter by User:</label>
            <select
              id="userId"
              name="userId"
              value={filters.userId}
              onChange={handleFilterChange}
            >
              <option value="">All Users</option>
              {users
                .filter((user) => user.role !== "Admin")
                .map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.username}
                  </option>
                ))}
            </select>
          </div>
        )}

        <div className="filter-group">
          <label htmlFor="sortBy">Sort By:</label>
          <select
            id="sortBy"
            name="sortBy"
            value={filters.sortBy}
            onChange={handleFilterChange}
          >
            <option value="createdAt">Date</option>
            <option value="totalAmount">Total Price</option>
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
      </div>

      {loading && <div className="loading">Loading orders...</div>}

      {!loading && orders.length === 0 && (
        <div className="no-orders">No orders found.</div>
      )}

      {!loading && orders.length > 0 && (
        <>
          <div className="orders-grid">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-info">
                  <p className="order-id">Order #{order._id}</p>
                  <h3 className="order-payment-method">
                    {order.paymentMethod}
                  </h3>
                  <p className="order-date">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                  <div className="order-list">
                    {order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <div>
                          <span className="item-name">{item.name}</span>
                          <span className="item-quantity">
                            {" "}
                            x{item.quantity}
                          </span>
                        </div>

                        <span className="item-price">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="order-meta">
                    <span className="order-total">
                      Total: ${order.totalAmount}
                    </span>
                    {isAdmin && order.userId && (
                      <span className="order-user">
                        {" "}
                        {typeof order.userId === "object"
                          ? order.userId.username
                          : order.userId}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {pagination.totalPages !== 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
              >
                Previous
              </button>

              <span className="page-info">
                Page {pagination.currentPage} of {pagination.totalPages} | (
                {pagination.totalOrders} orders)
              </span>

              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

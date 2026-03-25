import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, paymentMethod, customerName, customerEmail } =
      req.body;

    const userId = req.user.id;

    if (!items || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Order must have at least one item!" });
    }

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ message: "Invalid total amount!" });
    }

    if (!customerName || !customerEmail) {
      return res
        .status(400)
        .json({ message: "Customer name and email are required!" });
    }

    for (const item of items) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({ message: "Product not found!" });
      }

      if (item.quantity > product.stock) {
        return res
          .status(400)
          .json({ message: "Insufficient stock for product!" });
      }

      product.stock -= item.quantity;

      if (product.stock === 0) {
        product.status = "Inactive";
      }

      await product.save();
    }

    const order = await Order.create({
      userId,
      items,
      totalAmount,
      paymentMethod: paymentMethod || "Cash on Delivery",
      customerName,
      customerEmail,
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    // Get all orders, populate user info
    const orders = await Order.find()
      .populate("userId", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    // Get userId from authenticated user
    const userId = req.user.id;

    // Get orders for this user
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({ orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    const order = await Order.findById(id).populate("userId", "username email");

    if (!order) {
      return res.status(404).json({ message: "Order not found!" });
    }

    if (order.userId._id.toString() !== userId && userRole !== "Admin") {
      return res.status(403).json({ message: "Access denied!" });
    }

    res.status(200).json({ order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found!" });
    }

    res.status(200).json({
      message: "Order status updated!",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

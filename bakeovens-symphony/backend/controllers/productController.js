import Product from "../models/Product.js";

export const create = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      image,
      category,
      status,
      stock,
      isFeatured,
    } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Product name is required!" });
    }

    if (price === undefined || price === null) {
      return res.status(400).json({ message: "Product price is required!" });
    }

    if (typeof price !== "number" || price < 0) {
      return res
        .status(400)
        .json({ message: "Price must be a positive number!" });
    }

    if (typeof stock !== "number" || stock < 0) {
      return res
        .status(400)
        .json({ message: "Stock must be a positive number!" });
    }

    const productExists = await Product.findOne({ name });
    if (productExists) {
      return res.status(400).json({ message: "Product already exists!" });
    }

    if (isFeatured === true) {
      const featuredCount = await Product.countDocuments({
        isFeatured: true,
        status: "Active",
      });

      if (featuredCount >= 5) {
        return res.status(400).json({
          message: "Cannot add more than 5 featured products!",
        });
      }
    }

    const product = await Product.create({
      name,
      description,
      price,
      image,
      category,
      status: status,
      stock,
      isFeatured: isFeatured,
    });

    res.status(201).json({
      message: "Product listing completed!",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const category = req.query.category;
    const isFeatured = req.query.isFeatured;
    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortOrder || "desc";

    if (page < 1 || limit < 1) {
      return res
        .status(400)
        .json({ message: "Page and limit must be positive numbers!" });
    }

    const filter = { status: "Active" };

    if (category) {
      filter.category = category;
    }

    if (isFeatured !== undefined) {
      filter.isFeatured = isFeatured === "true";
    }

    const skip = (page - 1) * limit;

    const sortObj = {};
    sortObj[sortBy] = sortOrder === "asc" ? 1 : -1;

    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    const totalProducts = await Product.countDocuments(filter);

    res.status(200).json({
      products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
        totalProducts,
        limit,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeatured = async (req, res) => {
  try {
    const featuredProducts = await Product.find({
      status: "Active",
      isFeatured: true,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      products: featuredProducts,
      count: featuredProducts.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      price,
      image,
      category,
      status,
      stock,
      isFeatured,
    } = req.body;

    const productExists = await Product.findById(id);
    if (!productExists) {
      return res.status(400).json({ message: "Product does not exist!" });
    }

    if (price !== undefined && (typeof price !== "number" || price < 0)) {
      return res
        .status(400)
        .json({ message: "Price must be a positive number!" });
    }

    if (stock !== undefined && (typeof stock !== "number" || stock < 0)) {
      return res
        .status(400)
        .json({ message: "Stock must be a positive number!" });
    }

    if (isFeatured === true && productExists.isFeatured !== true) {
      const featuredCount = await Product.countDocuments({
        isFeatured: true,
        status: "Active",
      });

      if (featuredCount >= 5) {
        return res.status(400).json({
          message: "Cannot have more than 5 featured products!",
        });
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        description,
        price,
        image,
        category,
        status,
        stock,
        isFeatured,
        updatedAt: new Date(),
      },
      { new: true },
    );

    res.status(200).json({
      message: "Product successfully updated!",
      product: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const productExists = await Product.findById(id);
    if (!productExists) {
      return res.status(400).json({ message: "Product does not exist!" });
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      message: "Product successfully deleted!",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

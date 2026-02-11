import mongoose from "mongoose";
import Product from "../models/Product.js";

export const create = async (req, res) => {
  try {
    const { name, slug, description, price } = req.body;

    const productExists = await Product.findOne({ slug });
    if (productExists)
      return res.status(400).json({ message: "Product already exists!" }); // 400 error client side

    const product = await Product.create({ name, slug, description, price });
    res.status(201).json({ message: "Product listing completed!", product }); // call success response; 200 generic "success"
  } catch (error) {
    res.status(500).json({ message: error.message }); // 500 internal server error
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, slug, description, price } = req.body;
    const productExists = await Product.findById(id);
    if (!productExists)
      return res.status(400).json({ message: "Product does not exist!" }); // 400 error client side

    const productFields = {
      name,
      slug,
      description,
      price,
      updatedAt: new Date(),
    };
    const product = await Product.updateOne(
      { _id: new mongoose.Types.ObjectId(id) },
      { $set: productFields },
    );
    res.status(200).json({ message: "Product successfully updated!", product }); // call success response; 200 generic "success"
  } catch (error) {
    res.status(500).json({ message: error.message }); // 500 internal server error
  }
};

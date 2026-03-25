import express from "express";
import {
  create,
  getAll,
  getFeatured,
  update,
  deleteProduct,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, create);

router.get("/", getAll);

router.get("/featured", getFeatured);

router.put("/:id", authMiddleware, update);

router.delete("/:id", authMiddleware, deleteProduct);

export default router;

import { Router } from "express";
import { ProductController } from "./product.controller";

const router = Router();

router.get("/products", ProductController.getAll);
router.get("/product/:id", ProductController.getById);
router.post("/product", ProductController.create);
router.patch("/product/:id", ProductController.update);
router.delete("/product", ProductController.getAll)

export default router
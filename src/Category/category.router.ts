import {Router} from "express"
import { CategoryController } from "./category.controller"

const router = Router()

router.get('/categories', CategoryController.getAll)
router.post('/categories', CategoryController.create)
router.get('/categories/:id', CategoryController.getCategoryById)
router.patch('/categories/:id', CategoryController.update)
router.delete('/categories/:id', CategoryController.delete)

export default router

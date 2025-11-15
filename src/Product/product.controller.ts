import { ProductService } from "./product.service";
import type { CreateProductTwo, IControllerContract, UpdateProduct } from "./product.types";

export const ProductController: IControllerContract = {
	getAll: async (req, res) => {
		const take = Number(req.query.take);
		let takeNumber: undefined | number;
		if (take) {
			if (Number.isNaN(Number(take))) {
				res.status(400).json("Query Take must be an integer");
				return;
			}
			takeNumber = Number(take);
		}
		const products = await ProductService.getAll(takeNumber);
		res.status(200).json(products);
	},
	getById: async (req, res) => {
		const id = Number(req.params.id);

		if (Number.isNaN(id)) {
			res.status(400).json("ID must be integer");
			return;
		}

		const product = await ProductService.getById(id);

		if (!product) {
			res.status(404).json("Product not found");
			return;
		}
		res.status(200).json(product);
		
	},
	create: async (req, res) => {
		const data: CreateProductTwo = req.body;
		if (!data.name || !data.categoryId || !data.price) {
			res.status(422).json(`Invalid data`);
			return;
		}
		if (typeof data.name !== "string") {
			res.status(422).json(`Name must be a string`);
			return;
		}
		if (typeof data.categoryId !== "string") {
			res.status(422).json(`Category must be a string`);
			return;
		}
		if (Number.isNaN(data.price)) {
			res.status(422).json(`Price must be an integer`);
			return;
		}
		const product = await ProductService.create(data);
	
		res.status(201).json(product);
	},
	update: async (req, res) => {
		const data: UpdateProduct = req.body;
		const id = Number(req.params.id);
		if (Number.isNaN(id)) {
			res.status(400).json("ID must be integer");
			return;
		}
		if (!data.name && !data.category && !data.price) {
			res.status(422).json(`Update data is empty or invalid`);
			return;
		}
		if (data.name && typeof data.name !== "string") {
			res.status(422).json(`Name must be a string`);
			return;
		}
		if (data.category && typeof data.category !== "string") {
			res.status(422).json(`Category must be a string`);
			return;
		}
		if (data.price && Number.isNaN(data.price)) {
			res.status(422).json(`Price must be an integer`);
			return;
		}
		const product = await ProductService.update(id, data);
		res.status(200).json(product);
	},
	delete: async (req, res) => {
		const ProductId = Number(req.params.id)
		if (Number.isNaN(ProductId)) {
			res.status(400).json('ProductId must be a number');
			return
		}

		const deletedProduct = await ProductService.delete(ProductId)
		res.status(200).json(deletedProduct)
	}
};

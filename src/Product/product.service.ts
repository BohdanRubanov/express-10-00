import { ProductRepository } from "./product.repository";
import type { IServiceContract } from "./product.types";

export const ProductService: IServiceContract = {
	getAll: async (take) => {
		const products = await ProductRepository.getAll(take);
		return products;
	},
	getById: async (id) => {
		const productById = await ProductRepository.getById(id);
		if (!productById) return null;
		return productById;
	},
	create: async (data) => {
		const createdProduct = ProductRepository.create(data);	
		return createdProduct;
	},
	update: async (id, data) => {
		const updatedProduct = ProductRepository.update(id, data);
		return updatedProduct;
	},
	delete: async (id) =>{
		const deleteProduct = ProductRepository.delete(id);
		return deleteProduct
	}
};

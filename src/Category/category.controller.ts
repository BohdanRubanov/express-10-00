import { CategoryServise } from "./category.service";
import type { IControllerContract } from "./category.types";


export const CategoryController: IControllerContract = {
	getAll: async (req, res) => {
		const take = req.query?.take ? Number(req.query.take) : undefined;
		let takeNumber: undefined | number
		if (take) {
			if (Number.isNaN(Number(take))) {
				res.status(400).json('Take param must be a number');
				return
			}
			takeNumber = Number(take)
		}
		const getCategories = await CategoryServise.getAll(takeNumber)
		res.status(200).json(getCategories);
	},
	getCategoryById: async (req, res) => {
		const id = Number(req.params.id);

		if (Number.isNaN(id)) {
			res.status(400).json('Id must be a number');
			return
		}
		const category = await CategoryServise.getById(id)

		if (!category){
			res.status(400).json("data is incorrect")
			return
		}
		res.status(200).json(category);
	},
    create: async (req, res) => {
        const body = req.body
		const createdCategory = await CategoryServise.create(body)

		res.status(200).json(createdCategory);
    },
    update: async (req, res) => {
		const body = req.body
		const categoryId = Number(req.params.id)
		
		const updatedCategory = await CategoryServise.update(categoryId, body)
		
		if (!updatedCategory){
			res.status(400).json("data is incorrect")
			return
		}

		res.status(200).json(updatedCategory);
    },
	delete: async(req, res) => {
		const id = Number(req.params.id);

		if (Number.isNaN(id)) {
			res.status(400).json('Id must be a number');
			return
		}

		const deletedCategory = await CategoryServise.delete(id)

		if (!deletedCategory) {
			res.status(500).json('There was an error while deleting a category');
			return
		}
	}
};

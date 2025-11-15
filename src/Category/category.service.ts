import { IServiceContract } from "./category.types";
import { categoryRepository } from "./category.repository"

export const CategoryServise: IServiceContract = {
    getAll: async (take) =>{
        const categories = await categoryRepository.getAll(take);
        return categories 
    },
    getById: async (id) =>{
        const categoriesId = await categoryRepository.getById(id);
        return categoriesId
    },
    create: async (data) =>{
        const createCategories = await categoryRepository.create(data);
        return createCategories;
    },
    update: async (id, data)=>{
        const updateCategories = await categoryRepository.update(id, data);
        return updateCategories;
    },
    delete: async (id)=>{
        const delCategories = await categoryRepository.delete(id);
        return delCategories
    }
}
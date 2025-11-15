import type { Request, Response } from "express";
import { Prisma } from "../generated/prisma";

export type Category = Prisma.CategoryGetPayload<{}>;

export type CreateCategory = Prisma.CategoryUncheckedCreateInput

export type UpdateCategory = Prisma.CategoryUncheckedUpdateInput



export interface IControllerContract {
    getAll: (
        req: Request<object, Category[] | string, {take?: string }>,
        res: Response<Category[] | string>
    ) => void;
    getCategoryById: (
        req: Request<{id: string}, Category | string, object>,
        res: Response<Category | string>
    ) => void;
    create: (
        req: Request<object, Category | string, CreateCategory>,
        res: Response<Category | string>
    ) => void;
    update: (
        req: Request<{id: string}, Category | string, UpdateCategory>,
        res: Response<Category | string>
    ) => void;
    delete: (
        req: Request<{id: string}, Category | string, object>,
        res: Response<Category | string>
    ) => void;
}


export interface IServiceContract{
    getAll: (take?: number)  => Promise<Category[]>;
	getById: (id: number) => Promise<Category | null>;
	create: (data: CreateCategory) => Promise<Category>;
	update: (id: number, data: UpdateCategory) => Promise<Category>;
    delete: (id: number) => Promise<Category>;

}


export interface IRepositoryContract {
    getAll: (take?: number) => Promise<Category[]>
    getById: (id: number) => Promise<Category | null>
    create: (data: CreateCategory) => Promise<Category>
    update: (id: number, data: UpdateCategory) => Promise<Category>
    delete: (id: number) => Promise<Category>
}


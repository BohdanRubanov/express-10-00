import type { Request, Response } from "express";
import type { Prisma } from "../generated/prisma";

export type Product = Prisma.ProductGetPayload<{}>;
export type ProductWithCategory = Prisma.ProductGetPayload<{
	include: {
		category: true;
	};
}>;

export type CreateProduct = Prisma.ProductCreateInput;

export type CreateProductTwo = Prisma.ProductUncheckedCreateInput;

export type UpdateProduct = Prisma.ProductUpdateInput;

export type UpdateProductTwo = Prisma.ProductUncheckedUpdateInput;

export interface IServiceContract {
	getAll: (take?: number) => Promise<Product[]>;
	getById: (id: number) => Promise<Product | null>;
	create: (data: CreateProductTwo) => Promise<Product>;
	update: (id: number, data: UpdateProductTwo) => Promise<Product>;
	delete: (id: number) => Promise<Product>;
}

export interface IControllerContract {
	getAll: (
		req: Request<object, Product[] | string, object, { take?: string }>,
		res: Response<Product[] | string>,
	) => Promise<void>;
	getById: (
		req: Request<{ id: string }, Product | string, object>,
		res: Response<Product | string>,
	) => Promise<void>;
	create: (
		req: Request<object, Product | string, CreateProductTwo>,
		res: Response<Product | string>,
	) => Promise<void>;
	update: (
		req: Request<{ id: string }, Product | string, UpdateProduct>,
		res: Response<Product | string>,
	) => Promise<void>;
	delete: (
		req: Request<{ id: string }, Product | string, object>,
		res: Response<Product | string>,
	) => Promise<void>;
}

export interface IRepositoryContract {
	getAll: (take?: number) => Promise<Product[]>;
	getById: (id: number) => Promise<ProductWithCategory | null>;
	create: (data: CreateProductTwo) => Promise<Product>;
	update: (id: number, data: UpdateProductTwo) => Promise<Product>;
	delete: (id: number) => Promise<Product>;
}


import { client } from "../client/client";
import { Prisma } from "../generated/prisma";
import type{  IRepositoryContract } from "./product.types";

export const ProductRepository: IRepositoryContract = {
	getAll: async (take) => {
		try {
			const products = await client.product.findMany({
                take
            });
			return products;
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError) {
				if (error.code === "P2024") {
					console.log(
						"Timed out fetching a new connection from the connection pool",
					);
				}
			}
			throw error;
		}
	},
	update: async (id, data) => {
		try {
			const product = await client.product.update({
				where: {
					id: id,
				},
				data: data,
			});
			return product;
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError) {
				switch (error.code) {
					case "P1000":
						console.error(
							"Authentication failed. Invalid database credentials.",
						);
						break;
					case "P1001":
						console.error("Database server was not found or is unreachable.");
						break;
					case "P1002":
						console.error("Database connection timed out.");
						break;
					case "P2024":
						console.error(
							"Timed out fetching a new connection from the connection pool.",
						);
						break;
					case "P2025":
						console.error(
							"Record not found or unable to perform the requested operation.",
						);
						break;
					default:
						console.error(`Prisma error: ${error.code}`);
				}
			}
			throw error;
		}
	},
	create: async (data) => {
		try {
			const product = await client.product.create({ data: data });
			return product;
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError) {
				switch (error.code) {
					case "P1000":
						console.error(
							"Authentication failed. Invalid database credentials.",
						);
						break;
					case "P1001":
						console.error("Database server was not found or is unreachable.");
						break;
					case "P1002":
						console.error("Database connection timed out.");
						break;
					case "P2024":
						console.error(
							"Timed out fetching a new connection from the connection pool.",
						);
						break;
					case "P2025":
						console.error(
							"Record not found or unable to perform the requested operation.",
						);
						break;
					default:
						console.error(`Prisma error: ${error.code}`);
				}
			}
			throw error;
		}
	},
	getById: async (id) => {
        try{
		const product = await client.product.findUnique({
			where: {
				id: id,
			},
            include: {
                category: true
            }
		});
		return product;}
        catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError) {
				switch (error.code) {
					case "P1000":
						console.error(
							"Authentication failed. Invalid database credentials.",
						);
						break;
					case "P1001":
						console.error("Database server was not found or is unreachable.");
						break;
					case "P1002":
						console.error("Database connection timed out.");
						break;
					case "P2024":
						console.error(
							"Timed out fetching a new connection from the connection pool.",
						);
						break;
					case "P2025":
						console.error(
							"Record not found or unable to perform the requested operation.",
						);
						break;
					default:
						console.error(`Prisma error: ${error.code}`);
				}
			}
			throw error;
		}
	},
	delete: async (id) => {
		try {
			const deleteProduct = await client.product.delete({
                where: {id}
            })

            return deleteProduct;
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError) {
				switch (error.code) {
					case "P1000":
						console.error(
							"Authentication failed. Invalid database credentials.",
						);
						break;
					case "P1001":
						console.error("Database server was not found or is unreachable.");
						break;
					case "P1002":
						console.error("Database connection timed out.");
						break;
					case "P2024":
						console.error(
							"Timed out fetching a new connection from the connection pool.",
						);
						break;
					case "P2025":
						console.error(
							"Record not found or unable to perform the requested operation.",
						);
						break;
					default:
						console.error(`Prisma error: ${error.code}`);
				}
			}
			throw error;
		}
	},
};

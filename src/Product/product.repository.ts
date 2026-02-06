import { client } from "../client/client";
import { Prisma } from "../generated/prisma";
import type { IRepositoryContract } from "./product.types";


const handlePrismaError = (error: unknown) => {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        switch (error.code) {
            case "P1000":
                console.error("Authentication failed. Invalid database credentials.");
                break;
            case "P1001":
                console.error("Database server was not found or is unreachable.");
                break;
            case "P1002":
                console.error("Database connection timed out.");
                break;
            case "P2024":
                console.error("Timed out fetching a new connection from the connection pool.");
                break;
            case "P2025":
                console.error("Record not found or unable to perform the requested operation.");
                break;
            default:
                console.error(`Prisma error: ${error.code}`);
        }
    }
    throw error;
};

export const ProductRepository: IRepositoryContract = {
    getAll: async (take) => {
        try {
            return await client.product.findMany({ take });
        } catch (error) {
            return handlePrismaError(error);
        }
    },
    update: async (id, data) => {
        try {
            return await client.product.update({
                where: { id },
                data: data,
            });
        } catch (error) {
            return handlePrismaError(error);
        }
    },
    create: async (data) => {
        try {
            return await client.product.create({ data });
        } catch (error) {
            return handlePrismaError(error);
        }
    },
    getById: async (id) => {
        try {
            return await client.product.findUnique({
                where: { id },
                include: { category: true }
            });
        } catch (error) {
            return handlePrismaError(error);
        }
    },
    delete: async (id) => {
        try {
            return await client.product.delete({ where: { id } });
        } catch (error) {
            return handlePrismaError(error);
        }
    },
};
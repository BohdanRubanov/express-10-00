import { client } from "../client/client";

import { Prisma } from "../generated/prisma";
import type{IRepositoryContract } from "./category.types";

export const categoryRepository: IRepositoryContract = {
    getAll: async (take) => {
        try{
            const categories = await client.category.findMany({
                take
            })
            return categories
        }catch (error){
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
               switch (error.code) {
                    case "P1000":
                        console.error("Authentication failed. Invalid database credentials.")
                        break
                    case "P1001":
                        console.error("Database server was not found or is unreachable.")
                        break
                    case "P1002":
                        console.error("Database connection timed out.")
                        break
                    case "P2024":
                        console.error("Timed out fetching a new connection from the connection pool.")
                        break
                    case "P2025":
                        console.error("Record not found or unable to perform the requested operation.")
                        break
                    default:
                        console.error(`Prisma error: ${error.code}`)
                }
            }
            throw error
        }
    },
    update: async (id,data) => {
       try{ 
       const category = await client.category.update({
            where:{id},
            data:data
        })
        return category
        }
        catch (error){
                if (error instanceof Prisma.PrismaClientKnownRequestError) {
                    switch (error.code) {
                        case "P1000":
                            console.error("Authentication failed. Invalid database credentials.")
                            break
                        case "P1001":
                            console.error("Database server was not found or is unreachable.")
                            break
                        case "P1002":
                            console.error("Database connection timed out.")
                            break
                        case "P2024":
                            console.error("Timed out fetching a new connection from the connection pool.")
                            break
                        case "P2025":
                            console.error("Record not found or unable to perform the requested operation.")
                            break
                        default:
                            console.error(`Prisma error: ${error.code}`)
                    }
                }
                throw error
            }
    },
    create: async (data) => {
        try{
            const category = await client.category.create({data:data})
            return category
        }catch (error){
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                switch (error.code) {
                    case "P1000":
                        console.error("Authentication failed. Invalid database credentials.")
                        break
                    case "P1001":
                        console.error("Database server was not found or is unreachable.")
                        break
                    case "P1002":
                        console.error("Database connection timed out.")
                        break
                    case "P2024":
                        console.error("Timed out fetching a new connection from the connection pool.")
                        break
                    case "P2025":
                        console.error("Record not found or unable to perform the requested operation.")
                        break
                    default:
                        console.error(`Prisma error: ${error.code}`)
                }
            }
            throw error
        }
    },
    getById: async (id) => {
        try{
        const category = await client.category.findUnique({
            where: {
                id:id
            }
        })
        return category}
        catch (error){
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                switch (error.code) {
                    case "P1000":
                        console.error("Authentication failed. Invalid database credentials.")
                        break
                    case "P1001":
                        console.error("Database server was not found or is unreachable.")
                        break
                    case "P1002":
                        console.error("Database connection timed out.")
                        break
                    case "P2024":
                        console.error("Timed out fetching a new connection from the connection pool.")
                        break
                    case "P2025":
                        console.error("Record not found or unable to perform the requested operation.")
                        break
                    default:
                        console.error(`Prisma error: ${error.code}`)
                }
            }
            throw error
        }
    },
    delete: async (id) => {
        try {
            const deleteCategory = await client.category.delete({
                where: {id}
            })
            return deleteCategory  
         }
         catch (error){
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                switch (error.code) {
                    case "P1000":
                        console.error("Authentication failed. Invalid database credentials.")
                        break
                    case "P1001":
                        console.error("Database server was not found or is unreachable.")
                        break
                    case "P1002":
                        console.error("Database connection timed out.")
                        break
                    case "P2024":
                        console.error("Timed out fetching a new connection from the connection pool.")
                        break
                    case "P2025":
                        console.error("Record not found or unable to perform the requested operation.")
                        break
                    default:
                        console.error(`Prisma error: ${error.code}`)
                }
            }
            throw error
        }
    }
}
import { client } from "../client/client";
import type { UserRepositoryContract } from "./user.types";

export const UserRepository: UserRepositoryContract = {
	async findByEmail(email) {
		try {
			return await client.user.findUnique({
				where: {
					email,
				},
			});
		} catch (error) {
			console.log(error);
			throw error;
		}
	},

	async create(data) {
		try {
			return await client.user.create({
				data,
			});
		} catch (error) {
			console.log(error);
			throw error;
		}
	},
	async findByIdWithoutPassword(id) {
		try {
			return await client.user.findUnique({
				where: {
					id,
				},
				omit:{
					password: true
				}
			});
		} catch (error) {
			console.log(error);
			throw error;
		}
	},
};

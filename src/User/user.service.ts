import { sign } from "jsonwebtoken";
import { UserRepository } from "./user.repository";
import type { UserServiceContract } from "./user.types";
import { ENV } from "../config/env";
import { compare, hash } from "bcrypt";

export const UserService: UserServiceContract = {
	async login(data) {
		const user = await UserRepository.findByEmail(data.email);

		if (!user){
			return "Not found";
		} 
		const isMatch = await compare(data.password, user.password);
		if (!isMatch){
			return "Wrong credentials";
		} 
		const token = sign({id: user.id}, ENV.SECRET_KEY, {
		expiresIn: "7d"
		})
		return {token};
	},
	async register(data) {
		
		const user = await UserRepository.findByEmail(data.email);
		if (user) {
			return "User already exists";
		}
		
		const hashedPassword = await hash(data.password, 10);
		const dataWithHashedPassword = {
			...data,
			password: hashedPassword
		}
		const createdUser = await UserRepository.create(dataWithHashedPassword);
		const token = sign({id: createdUser.id}, ENV.SECRET_KEY, {
			expiresIn: "7d"
		})
		return {token} ;
	},
	
    async me(id){
		const me = await UserRepository.findByIdWithoutPassword(id)
		if(!me){
			return "not found user"
		}
		return me
	}
};

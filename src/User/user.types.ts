import type { Request, Response } from "express";
import type { Prisma } from "../generated/prisma";

export type User = Prisma.UserGetPayload<{}>;

export type CreateUser = Prisma.UserUncheckedCreateInput;
export type UserWithoutPassword = Prisma.UserGetPayload<{
	omit: { password: true };
}>;
export type UserLoginPayload = {
	email: string;
	password: string;
};
export interface AuthResult {
	token: string;
}
export interface AuthenticatedUser {
	id: number;
}
export interface UserControllerContract {
	login: (
		req: Request<
			object,
			AuthResult | { message: string },
			UserLoginPayload,
			object
		>,
		res: Response<AuthResult | { message: string }>,
	) => void;
	register: (
		req: Request<object, AuthResult | { message: string }, CreateUser, object>,
		res: Response<AuthResult | { message: string }>,
	) => void;
	me: (
		req: Request<object, UserWithoutPassword | { message: string }, object, object, {userId: number}>,
		res: Response<UserWithoutPassword | { message: string }, {userId: number}>,
	) => void;
	
}

export interface UserServiceContract {
	login: (data: UserLoginPayload) => Promise<AuthResult | string>;
	register: (data: CreateUser) => Promise<AuthResult | string>;
	me: (id: number) => Promise<UserWithoutPassword | string>
}

export interface UserRepositoryContract {
	findByEmail: (email: string) => Promise<User | null>;
	create: (data: CreateUser) => Promise<User>;
	findByIdWithoutPassword: (id: number) => Promise<UserWithoutPassword | null>;
}

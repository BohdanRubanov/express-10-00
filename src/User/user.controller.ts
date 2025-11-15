import { UserService } from "./user.service";
import type {UserControllerContract } from "./user.types";

export const UserController: UserControllerContract = {
	async login(req, res) {
		const result = await UserService.login(req.body);
		if (typeof result === "string") {
			if (result === "Wrong credentials") {
				res.status(422).json({ message: result });
			} else if (result === "Not found") {
				res.status(404).json({ message: result });
			} else {
				res.status(500).json({
					message: "Unknown error. Try again please",
				});
			}
			return;
		}
		res.status(200).json(result);
	},
	async register(req, res) {
		console.log(req.body)
		const result = await UserService.register(req.body);
		if (typeof result === "string") {
			if (result === "User already exists") {
				res.status(409).json({ message: result });
			} else {
				res.status(500).json({
					message: "Unknown error. Try again please",
				});
			}
			return;
		}
		res.status(200).json(result);
	},
	async me(req, res) {
		const me = await UserService.me(res.locals.userId);

		if (typeof me === "string") {
			res.status(404).json({
				message: "User was not found",
			});
			return;
		}
		res.status(200).json(me);
	}
		
};

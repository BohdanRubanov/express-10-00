import express, { type Express } from "express";
import productRouter from "./Product/product.router";
import categoryRouter from './Category/category.router'
import userRouter from './User/user.router'


const HOST: string = "localhost";
const PORT: number = 8000;

const app: Express = express();

app.use(express.json());
app.use(productRouter);
app.use(categoryRouter);
app.use(userRouter);



app.listen(PORT, HOST, () => {
	console.log(`Server is running on http://${HOST}:${PORT}`);
});

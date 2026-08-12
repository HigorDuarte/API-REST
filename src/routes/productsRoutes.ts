import express from "express"
import { ProductsController } from "../controllers/ProductsControllers"
import { myMiddleware } from "../middlewares/myMiddleware";

const productsController = new ProductsController();

const productsRoutes = express();

productsRoutes.get("/",  myMiddleware, productsController.index);
productsRoutes.post("/", myMiddleware, productsController.create);

export { productsRoutes }
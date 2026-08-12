import express from "express";
import { productsRoutes } from "./productsRoutes";

const routes = express();

routes.use("/products", productsRoutes);

export { routes };
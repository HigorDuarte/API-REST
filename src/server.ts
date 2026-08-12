import {NextFunction, Request, Response} from "express";
import express from "express";
import { routes } from "./routes";
import { AppError } from "./utils/AppError";
import { ZodError } from "zod";

const PORT = 3333;

const app = express();

app.use(express.json());

app.use(routes);

app.use((error: any, request: Request, response: Response, next: NextFunction) => {
    
    if(error instanceof AppError){
        return response.status(error.statusCode).json({message: error.message})
    }

    if(error instanceof ZodError){
        return response.status(400).json({utils: error.issues})
    }

    response.status(500).json({message: error.message}) 
})  

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
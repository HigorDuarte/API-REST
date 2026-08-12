import { Request, Response } from "express"
import { z } from "zod"; 

class ProductsController {

    index(request: Request, response: Response){
        const {name, id} = request.body
    
        response.status(200).send({name, id});
    }

    create(request: Request, response: Response){
        
        const bodySchema = z.object({
            product: z.string().regex(/^[A-Za-zA-ÿ\s]+$/, {message: "Só é aceito letras e acentos"}),
            price: z.coerce.number().nullish()
        })
        
        const {product, price} = bodySchema.parse(request.query)
        
        const {productId} = request

        response.status(201).send({product, price, idProduct: productId})
    }

}

export { ProductsController }
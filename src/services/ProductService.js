import axios from "axios";
import { environment } from "../environment/environment";
import { ApiUrl } from "./ApiUrl";

export class ProductService {
    async getAllProducts() {
        try {
            const response = await axios.get(ApiUrl.products)
            console.log( 'data',response.data)
           return response.data

        } catch (e) {
            console.log('Error ', e)

        }
    }

}
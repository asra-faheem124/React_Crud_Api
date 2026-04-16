import { environment } from "../environment/environment";

export const ApiUrl ={
    products: `${environment.baseUrl}products`,
    addProduct: `${environment.baseUrl}products/add`,
    updateProduct:(id) => `${environment.baseUrl}products/${id}`,
    deleteProduct:(id) => `${environment.baseUrl}products/${id}`,
    posts: `${environment.baseUrl}posts`

}
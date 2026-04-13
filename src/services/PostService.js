import axios from "axios";
import { ApiUrl } from "./ApiUrl";

export class PostService {
    async getAllPosts () {
        try {
            const response = await axios.get(ApiUrl.posts)
            console.log(response.data)
            return response.data
        } catch (error) {
           console.log('Error',error) 
        }
    }
}
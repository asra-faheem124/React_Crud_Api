import axios from "axios";
import { environment } from "../environment/environment";
import { ApiUrl } from "./ApiUrl";

export class ProductService {
    // get all data
  async getAllProducts() {
    try {
      const response = await axios.get(ApiUrl.products);
      console.log("All Products: ", response.data);
      return response.data;
    } catch (error) {
      console.log("Error: ", error);
    }
  }

  // get single data
  async getSingleProduct(id) {
    try {
      const response = await axios.get(`${ApiUrl.products}/${id}`);
    console.log('Single Product: ', response.data);
    return response.data
    } catch (error) {
      console.log("Error: ", error);
    }
  }

  // add data
  async addProduct(data) {
    try {
        const response = await axios.post(ApiUrl.addProduct, data)
        console.log("Product Added: ", response.data)
        return response.data
    } catch (error) {
        console.log("Error: ", error);        
    }
}

// update data
  async updateProduct(id, data) {
      try {
          const response = await axios.put(ApiUrl.updateProduct(id), data);
          console.log("Updated: ", response.data)
          return response.data
        } catch (error) {
        console.log("Error: ", error);
    }
  }

  // delete data
  async deleteProduct(id) {
    try {
      const response = await axios.delete(ApiUrl.deleteProduct(id));
      console.log('Deleted: ', response.data);
      return response.data;
    } catch (error) {
      console.log('Error: ', error);
      return null;
    }
  }
}

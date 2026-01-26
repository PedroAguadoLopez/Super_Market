import { ProductCategory } from "../classes/productCategory";
import { Product } from "../classes/products.js";

export class ProductDataBase
{
    static getData() //Static hace nuestra función estática
    {
        let categories = [];

        let bakeryProducts = [];
        let bread = new Product("pan");
        bakeryProducts.push(bread);

        let bakeryCategory = new ProductCategory("Panadería", bakeryProducts);

        categories.push(bakeryCategory);
        
        return categories;

    }
}
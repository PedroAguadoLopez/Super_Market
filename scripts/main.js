import { ProductCategory } from "./classes/productCategory.js";
import { ProductDataBase } from "./database/productDatabase.js";

const categories = ProductDataBase.getData();

let categorySample = new ProductCategory("Carne");
categorySample.render();

'use client'
import React from "react";
import { Product } from "../model/Product";
import axios from "axios";
import styles from "./page.module.css";

// <ProductView product= {product} />
type ProductViewProps = {
    product: Product;
    onDelete?: (product: Product) => void;
    onEdit?: (product: Product) => void;
}

const productView: React.FC<ProductViewProps> = React.memo(({product, onDelete, onEdit}) => {

    console.log("Rendering ProductView for product: ", product.id);

    async function handleDelete() {
        try {
            const deleteUrl = process.env.NEXT_PUBLIC_API_URL + "/products/" + product.id;
            await axios.delete(deleteUrl);
            if(onDelete) {  
                onDelete(product);
            }            
        } catch (error) {            
            alert("Failed to delete product. Please try again.");
        }       
    }

    async function handleEdit(product: Product) {
        try {
            if(onEdit) {
                onEdit(product);
            }
        } catch (error) {
            alert("Failed to edit product. Please try again.");
        }
    }

    return (
        <div className={styles.product} key={product.id}>
                        <p>Id: {product.id}</p>
                        <h4>{product.name}</h4>
                        <p>{product.description}</p>
                        <p>Price: ${product.price?.toFixed(2)}</p>
                        <div>
                             <button className="btn btn-danger" onClick={handleDelete}>Delete</button> &nbsp; 
                            <button className="btn btn-info" onClick={() => handleEdit(product)}>Edit</button>
                        </div>

                        
                    </div>
    )
})
export default productView;
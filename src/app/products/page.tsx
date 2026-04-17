'use client'

import axios from "axios";
import styles from './page.module.css'
import type { Product } from "@/model/Product";
import { useRouter } from "next/navigation";
import { useTitle } from "@/hooks/useTitle";
import { useProducts } from "@/hooks/useProducts";
import { useCallback, useMemo, useState } from "react";
import ProductView from "@/components/ProductView";

const url = "http://localhost:9000/secure_products";


function ListProductsPage() {   
    
    const {products, setProducts} = useProducts(url);
    const [isMessageVisible, setVisible] = useState(true);
    //const navigate = useNavigate();  
    const router = useRouter();   
    useTitle("List Products");    

    const onProductDelete = useCallback(async (product: Product) => {
        try {            
            const copy = [...products];

            const index = copy.findIndex((p) => p.id === product.id);
            copy.splice(index, 1);
            setProducts(copy);
        } catch (error) {
            alert("Failed to delete product. Please try again.");
        }
        
    }, [products])

    const handleEdit = useCallback((product: Product) => {
        //navigate to edit page
        //navigate("/products/" + product.id, {state: {product}});
        router.push("/products/" + product.id);
    }, []);

    const calculateTotalPrice = useMemo(() => {
        var total = 0;
        products.forEach((product) => {
            if(product.price) {
                total += product.price;
            }
        })
        return total;
    }, [products]);

    return (
        <div>
            <h3>List of Products</h3>
            <div>Total Price: {calculateTotalPrice}</div>
            {isMessageVisible ? <div> Demo for ListProducts</div> : null}
            <br/>
            <button className="btn btn-info" onClick={() => setVisible(!isMessageVisible)}>{isMessageVisible ? "Hide" : "Show"} Message</button>
            <div style={{display: 'flex', flexFlow: 'row wrap', justifyContent: 'center'}}>
                {products.map((product) => (
                    <ProductView key={product.id} product={product} onDelete={onProductDelete} onEdit={handleEdit} />
                    /*<div className="product" key={product.id}>
                        <p>Id: {product.id}</p>
                        <h4>{product.name}</h4>
                        <p>{product.description}</p>
                        <p>Price: ${product.price?.toFixed(2)}</p>
                        <div>
                            <button className="btn btn-danger" onClick={() => handleDelete(product)}>Delete</button> &nbsp;
                            <button className="btn btn-info" onClick={() => handleEdit(product)}>Edit</button>
                        </div>

                        
                     </div>*/
                ))}
            </div>
        </div>
    );
}

export default ListProductsPage;
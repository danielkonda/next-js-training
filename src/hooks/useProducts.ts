import { useEffect, useState } from "react";
import type { Product } from "../model/Product";
import type { AppState } from "../redux/store";
import { useSelector } from "react-redux";
import axios from "axios";
import { useRouter } from "next/navigation";

//const url = "http://localhost:9000/secure_products";

export function useProducts(url: string) {

    const [products, setProducts] = useState<Product[]> ([]);
    const auth = useSelector((state: AppState) => state.auth);
    //const navigate = useNavigate();
    const router = useRouter();

    async function fetchProducts(signal: AbortSignal) {
        try {
            if(!auth.isAuthenticated) {                
                router.push("/login");
                return;
            }
            const response = await axios.get<Product[]>(url, {signal});
            
            setProducts(response.data);
            console.log("Products:", response.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }

    useEffect(() => {
        const controller = new AbortController();
            fetchProducts(controller.signal);

            return () => {
                console.log("Cleaning up...");
                controller.abort();
            }
        }, []);

        return {products, setProducts, fetchProducts}
    }
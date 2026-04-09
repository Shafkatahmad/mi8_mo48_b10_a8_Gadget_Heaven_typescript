import { useEffect, useState } from "react"
// import { Product } from "../types/product"
import type { Product } from "../types/product"

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  // useEffect(() => {
  //   fetch("/productData.json")
  //   .then(res => res.json())
  //   // .then((data: Product[]) => setProducts(data))
  //   .then((data) => {
  //     if(Array.isArray(data)) {
  //       setProducts(data);
  //     } else if(typeof data === 'object') {
  //       console.log("API did not return an array of products. Return an Object")
  //     } else {
  //       console.log("API did not return an array of products");
  //     }
  //   })
  // }, [])

  useEffect(() => {
    const fetchData = async() => {
      try {
        const response = await fetch("/productData.json");

        if(!response.ok) {
          throw new Error("Failed to fetch new product data");
        }

        const data = await response.json();

        if(Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error("API didn't returned an array");
        }
      } catch(error) {
        console.error("Error loading products:", error);
      }
    }

    fetchData();
  }, [])

  return products;
}

// handled if fetch doesn't doesn't give response as we expected like here I am expecting the fetch to return an array type. and handle if it doesn't return an array type.
const CART_KEY = "cart-products";
const WISH_KEY = "wish-products";

// cart products getter
export const getCartProducts = (): number[] => {
  const data = localStorage.getItem(CART_KEY);
  if(!data) return [];

  try {
    const parsed = JSON.parse(data);

    if(Array.isArray(parsed)) {
      return parsed
    }

    return [];
  }
  catch(error) {
    console.log("LocalStorage is corrupted", error);
    return [];
  }
}

// cart products setter
export const addToCart = (id:number): void => {
  const products = getCartProducts();

  if(!products.includes(id)) {
    products.push(id);
    localStorage.setItem(CART_KEY, JSON.stringify(products));
  }
}

// wishlist products getter
export const getWishProducts = (): number[] => {
  const data = localStorage.getItem(WISH_KEY);
  if(!data) return [];

  try {
    const parsed = JSON.parse(data);

    if(Array.isArray(parsed)) {
      return parsed;
    }

    return []
  }
  catch(error) {
    console.log("LocalStorage is corrupted!", error);
    return [];
  }
}

// wishList products setter
export const addToWish = (id:number): void => {
  const products = getWishProducts();

  if(!products.includes(id)) {
    products.push(id);
    localStorage.setItem(WISH_KEY, JSON.stringify(products));
  }
}


/**
 * If the local storage is corrupted like someone , and when we parse the local storage data and try to push our new product id into it, then our whole app would be crashed. To prepent that, we can use try-catch to verify if the local storage is corrupted. If not then we return the parsed data. if the local storage is corrupted then we return a empty array. 
 */
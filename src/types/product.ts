export type Category = "phone" | "laptop" | "accessories";
export type Product = {
  product_id: number,
  product_title: string,
  product_image: string,
  category: Category,
  price: number,
  description: string,
  availability: boolean,
  rating: number,
  specification: Record<string, string>;
  // specification: {[key: string]: any}
}

/**
 * Since I know the category names of my products and they won't change often, I can use string literal types into a union to specify them. And when I create a json file of this type product, if I misspelt any category name then typescript will warn that. and I any new category is added or category name changed, I can just change or add them in one place here.
 */
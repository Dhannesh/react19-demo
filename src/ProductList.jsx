import { Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";
import Product from "./Product";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await resp.json();
  return data.products;
};

const productPromise = fetchProducts();

const ProductList = () => {
  const products = use(productPromise);
  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
        Product List Latest Way
      </h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <Product {...product} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const Products = () => {
  return (
    <ErrorBoundary fallback={<p>Something went wrong!</p>}>
      <Suspense fallback={<h2>Loading Products...</h2>}>
        <ProductList />
      </Suspense>
    </ErrorBoundary>
  );
};
export default Products;

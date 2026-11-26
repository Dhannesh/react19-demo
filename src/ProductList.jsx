import { Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await resp.json();
  return data.products;
};

const productPromise = fetchProducts();

const Products = () => {
  return (
    <ErrorBoundary fallback={<p>Something went wrong!</p>}>
      <Suspense fallback={<h2>Loading Products...</h2>}>
        <ProductList />
      </Suspense>
    </ErrorBoundary>
  );
};

const ProductList = () => {
  const products = use(productPromise);
  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
        Product List
      </h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover bg-gray-100"
            />

            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between items-start gap-2 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                  {product.title}
                </h3>
                <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 text-xs font-semibold px-2 py-1 rounded shrink-0">
                  ★ {product.rating}
                </span>
              </div>

              <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
                {product.description}
              </p>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xl font-bold text-indigo-600">
                  ${product.price}
                </span>
                <button className="px-3.5 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;

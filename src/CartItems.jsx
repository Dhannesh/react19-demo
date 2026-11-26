import axios from "axios";
import { use, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

const fetchData = async () => {
  const resp = await axios.get("https://dummyjson.com/carts");
  console.log(resp.data.carts[0]);

  return resp.data.carts[0];
};

const cartPromise = fetchData();

const CartProducts = () => {
  return (
    <ErrorBoundary fallback={<p>Something went wrong!</p>}>
      <Suspense fallback={<h2>Loading cart...</h2>}>
        <CartItems />
      </Suspense>
    </ErrorBoundary>
  );
};

const CartItems = () => {
  const { products } = use(cartPromise);
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">
        Cart Items
      </h1>
      <ul className="space-y-4">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-28 h-28 object-cover rounded-lg bg-gray-100 shrink-0"
            />

            <div className="flex-1 w-full">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {product.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-4 text-sm text-gray-600">
                <p>
                  Price:{" "}
                  <span className="font-medium text-gray-800">
                    ${product.price}
                  </span>
                </p>
                <p>
                  Quantity:{" "}
                  <span className="font-medium text-gray-800">
                    {product.quantity}
                  </span>
                </p>
                <p>
                  Total:{" "}
                  <span className="font-medium text-gray-800">
                    ${product.price * product.total}
                  </span>
                </p>
                <p>
                  Discount:{" "}
                  <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded">
                    {product.discountPercentage}%
                  </span>
                </p>
                <p>
                  Total Discount:{" "}
                  <span className="font-medium text-green-600">
                    -${product.discountedTotal}
                  </span>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">
                  Final Price
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  $
                  {(
                    product.price * product.total -
                    product.discountedTotal
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default CartProducts;

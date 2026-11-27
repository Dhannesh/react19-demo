# React 19 :: use()

It is a built-in React API (introduced in React 19) that allows you to read a value from a Promise or Context.
It is particularly useful when working with asynchronous data and Context API.
Let's understand it step by step using your DummyJSON Products API.

Normally, when we fetch data from an API, we use useEffect() and useState().

```
const [products, setProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  fetchProducts();
}, []);
```

React 19 provides another approach using `use()`

```
const data = use(productsPromise);
```

### Here, use() reads the Promise.

- If the Promise is pending, React suspends rendering.
- If the Promise is fulfilled, React returns its resolved value.
- If the Promise is rejected, React throws the error to the nearest Error Boundary.

### Using use() with an API

#### Step 1: Create an API function

```
const fetchProducts = async () => {
  const response = await fetch(
    "https://dummyjson.com/products"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};
```

#### Step 2: Create a Promise

```
const productsPromise = fetchProducts();
```

This executes the API request and returns a Promise.

#### Step 3: Read the Promise using use()

```
import { use, Suspense } from "react";

const ProductList = () => {

  const data = use(productsPromise);

  return (
    <div>
      {data.products.map(product => (
        <h3 key={product.id}>
          {product.title}
        </h3>
      ))}
    </div>
  );
};
```

#### Step 4: Use Suspense

```
const App = () => {
  return (
    <Suspense fallback={<h2>Loading products...</h2>}>
      <ProductList />
    </Suspense>
  );
};
```

### How does use() work internally?

![alt text](./image.png)

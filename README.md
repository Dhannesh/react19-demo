# React 19 :: use()

It is a built-in React API (introduced in React 19) that allows you to read a value from a Promise or Context.
It is particularly useful when working with asynchronous data and Context API.
Let's understand it step by step using your DummyJSON Products API.

```
const Product = (product) => {
  return (
    <>
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div >
        <div >
          <h3 >
            {product.title}
          </h3>
          <span>
            ★ {product.rating}
          </span>
        </div>

        <p >
          {product.description}
        </p>

        <div >
          <span >
            ${product.price}
          </span>
          <button>
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};
export default Product;

```

Normally, when we fetch data from an API, we use useEffect() and useState().

```
 const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      const data = await resp.json();
      setProducts(data.products);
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

We use this package because it provides an easy-to-use ErrorBoundary component.
`npm i react-error-boundary`
suspense handle loading state

```
const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await resp.json();
  return data.products;
};

const productsPromise = fetchProducts();
const ProductList = () => {
  const products = use(productPromise);
  return (
    <div>
      <h1>
        Product List Latest Way
      </h1>
      <ul >
        {products.map((product) => (
          <li
            key={product.id}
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
```

This executes the API request and returns a Promise.

### How does use() work internally?

![alt text](./image.png)

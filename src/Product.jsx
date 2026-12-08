const Product = (product) => {
  return (
    <>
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
    </>
  );
};
export default Product;

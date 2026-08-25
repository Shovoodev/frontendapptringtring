import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import ProduceImage from "../components/ProduceImage";
import ProductCard from "../components/ProductCard";

import { api } from "../lib/api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { slug } = useParams();

  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [qty, setQty] = useState(1);
  const [notFound, setNotFound] = useState(false);
  const [added, setAdded] = useState(false);

  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    setProduct(null);
    setRelatedProducts([]);
    setNotFound(false);
    setSelectedImage(0);

    async function loadProduct() {
      try {
        // Get current product
        const productData = await api.get(`/products/${slug}`);

        setProduct(productData);

        // Get all products
        try {
          const productsData = await api.get("/products");

          // Make sure we always have an array
          const products = Array.isArray(productsData)
            ? productsData
            : productsData?.products || [];

          // Remove current product
          const filteredProducts = products
            .filter((item) => {
              const currentId = productData._id || productData.id;
              const itemId = item._id || item.id;

              return itemId !== currentId;
            })
            .slice(0, 5);

          setRelatedProducts(filteredProducts);
        } catch (error) {
          console.error(
            "Could not load related products:",
            error
          );
        }
      } catch (error) {
        console.error("Could not load product:", error);
        setNotFound(true);
      }
    }

    loadProduct();
  }, [slug]);

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 max-w-6xl mx-auto px-4 py-20 text-center">
          <p className="text-charcoal/60">
            This product isn't available anymore.
          </p>
        </main>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const images = product.images || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* PRODUCT DETAIL */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10">

          {/* ========================= */}
          {/* IMAGE GALLERY */}
          {/* ========================= */}

          <div>
            {/* Main image */}
            <div className="w-full aspect-square">
              <ProduceImage
                name={product.name}
                src={images[selectedImage]?.url}
                className="w-full h-full"
              />
            </div>

            {/* Image thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-3 mt-4">
                {images.map((image, index) => (
                  <button
                    key={image.publicId || index}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square overflow-hidden rounded-card border-2 transition ${selectedImage === index
                        ? "border-forest"
                        : "border-forest/10 hover:border-forest/40"
                      }`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ========================= */}
          {/* PRODUCT INFORMATION */}
          {/* ========================= */}

          <div>
            {/* Featured */}
            {product.featured && (
              <span className="picked-stamp mb-3 inline-flex">
                picked today
              </span>
            )}

            {/* Name */}
            <h1 className="font-display text-3xl text-forest mb-2">
              {product.name}
            </h1>

            {/* Unit + Category */}
            <div className="text-charcoal/50 text-sm mb-4">
              {product.unit}

              {product.category?.name && (
                <>
                  {" · "}
                  {product.category.name}
                </>
              )}
            </div>

            {/* Price */}
            <div className="font-mono text-2xl mb-6">
              ${Number(product.price).toFixed(2)}

              {product.compareAt && (
                <span className="ml-2 text-base text-charcoal/40 line-through">
                  ${Number(product.compareAt).toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-charcoal/70 mb-8 max-w-md">
              {product.description}
            </p>

            {/* Quantity + Cart */}
            <div className="flex items-center gap-3 mb-4">
              {/* Quantity */}
              <div className="flex items-center border border-forest/20 rounded-card">
                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => Math.max(1, q - 1))
                  }
                  className="px-3 py-2 hover:bg-forest/5"
                >
                  −
                </button>

                <span className="px-3 font-mono">
                  {qty}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQty((q) => q + 1)
                  }
                  className="px-3 py-2 hover:bg-forest/5"
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  addItem(product, qty);

                  setAdded(true);

                  setTimeout(() => {
                    setAdded(false);
                  }, 1500);
                }}
                className={`px-6 py-2.5 rounded-card text-white ${product.stock > 0
                    ? "bg-tomato hover:opacity-90"
                    : "bg-charcoal/30 cursor-not-allowed"
                  }`}
              >
                {product.stock > 0
                  ? added
                    ? "Added ✓"
                    : "Add to cart"
                  : "Out of stock"}
              </button>
            </div>

            {/* Stock */}
            <div className="text-sm text-charcoal/50">
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Out of stock"}
            </div>
          </div>
        </div>

        {/* ================================= */}
        {/* YOU MAY ALSO LIKE */}
        {/* ================================= */}

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl text-forest">
                  You may also like
                </h2>

                <p className="text-sm text-charcoal/50 mt-1">
                  Add more products to your cart
                </p>
              </div>
            </div>

            {/* Product cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item._id || item.id}
                  product={item}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
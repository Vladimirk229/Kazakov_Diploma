import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/productApi";
import { addItemToCart } from "../api/cartApi";
import "../styles/product.css";

function UserProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        setErrorMessage("Failed to load product.");
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addItemToCart({
        productId: Number(id),
        quantity: Number(quantity),
      });

      setMessage("Product added to cart.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to add product to cart.");
      setMessage("");
    }
  };

  if (errorMessage && !product) {
    return <p className="product-page__error">{errorMessage}</p>;
  }

  if (!product) {
    return <p className="product-page__loading">Loading...</p>;
  }

  return (
    <div className="product-page">
      <div className="product-page__card">
        <h1 className="product-page__title">{product.name}</h1>

        <p className="product-page__category">
          Category: {product.category}
        </p>

        <p className="product-page__description">{product.description}</p>

        <p className="product-page__price">${product.price}</p>

        <p className="product-page__stock">
          In stock: {product.stock_quantity}
        </p>

        <div className="product-page__actions">
          <label className="product-page__label" htmlFor="quantity">
            Quantity
          </label>

          <input
            id="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className="product-page__input"
          />

          <button
            type="button"
            className="product-page__button"
            onClick={handleAddToCart}
          >
            Add to cart
          </button>
        </div>

        {message && <p className="product-page__success">{message}</p>}
        {errorMessage && <p className="product-page__error">{errorMessage}</p>}
      </div>
    </div>
  );
}

export default UserProductPage;
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productApi";
import "../styles/product.css";

function GuestProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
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

  if (errorMessage) {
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

        <Link to="/login" className="product-page__button">
          Login to buy
        </Link>
      </div>
    </div>
  );
}

export default GuestProductPage;
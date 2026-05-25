import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createOrder } from "../api/orderApi";
import "../styles/cart.css";

function OrderConfirmationPage() {
  const [order, setOrder] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleCreateOrder = async () => {
      try {
        const data = await createOrder();
        setOrder(data);
        setErrorMessage("");
      } catch (error) {
        setErrorMessage("Failed to create order.");
      } finally {
        setIsLoading(false);
      }
    };

    handleCreateOrder();
  }, []);

  if (isLoading) {
    return (
      <div className="cart-page">
        <div className="cart-page__card">
          <h1 className="cart-page__title">Order confirmation</h1>
          <p className="cart-page__empty">Creating your order...</p>
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="cart-page">
        <div className="cart-page__card">
          <h1 className="cart-page__title">Order confirmation</h1>
          <p className="cart-page__error">{errorMessage}</p>
          <Link to="/cart" className="cart-page__button">
            Return to cart
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__card">
        <h1 className="cart-page__title">Order created successfully</h1>

        <p className="cart-page__success">
          Your order has been created successfully.
        </p>

        <div className="cart-page__list">
          <div className="cart-page__item">
            <div className="cart-page__info">
              <h3 className="cart-page__item-title">Order ID: {order.id}</h3>
              <p className="cart-page__item-category">
                Created at: {order.created_at}
              </p>
              <p className="cart-page__item-price">
                Total price: ${Number(order.total_price).toFixed(2)}
              </p>
              <p className="cart-page__item-category">
                Status ID: {order.status_id}
              </p>
            </div>
          </div>
        </div>

        <div className="cart-page__footer-actions">
          <Link to="/user-home" className="cart-page__button">
            Continue shopping
          </Link>

          <Link
            to="/orders"
            className="cart-page__button cart-page__button--primary"
          >
            View my orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmationPage;
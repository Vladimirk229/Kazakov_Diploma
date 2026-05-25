import { useEffect, useState } from "react";
import { getUserOrders } from "../api/orderApi";
import "../styles/cart.css";
import "../styles/admin.css";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const getStatusName = (statusId) => {
    switch (Number(statusId)) {
      case 1:
        return "New";
      case 2:
        return "Paid";
      case 3:
        return "Shipped";
      case 4:
        return "Completed";
      case 5:
        return "Cancelled";
      default:
        return "Unknown";
    }
  };

  const getStatusClass = (statusId) => {
    switch (Number(statusId)) {
      case 1:
        return "order-status order-status--new";
      case 2:
        return "order-status order-status--paid";
      case 3:
        return "order-status order-status--shipped";
      case 4:
        return "order-status order-status--completed";
      case 5:
        return "order-status order-status--cancelled";
      default:
        return "order-status";
    }
  };

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const data = await getUserOrders();
        setOrders(data);
        setErrorMessage("");
      } catch (error) {
        setErrorMessage("Failed to load orders.");
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="cart-page">
        <div className="cart-page__card">
          <h1 className="cart-page__title">My orders</h1>
          <p className="cart-page__empty">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-page__card">
        <h1 className="cart-page__title">My orders</h1>

        {errorMessage && <p className="cart-page__error">{errorMessage}</p>}

        {!errorMessage && orders.length === 0 && (
          <p className="cart-page__empty">You do not have any orders yet.</p>
        )}

        {!errorMessage && orders.length > 0 && (
          <div className="cart-page__list">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`cart-page__item ${getStatusClass(order.status_id)}`}
              >
                <div className="cart-page__info">
                  <h3 className="cart-page__item-title">Order #{order.id}</h3>

                  <p className="cart-page__item-category">
                    Created at: {order.created_at}
                  </p>

                  <p className="cart-page__item-price">
                    Total price: ${Number(order.total_price).toFixed(2)}
                  </p>

                  <p className="cart-page__item-category">
                    Status: {getStatusName(order.status_id)}
                  </p>

                  <div className="cart-page__order-items">
                    <p className="cart-page__order-items-title">Items:</p>

                    {order.items && order.items.length > 0 ? (
                      <ul className="cart-page__order-items-list">
                        {order.items.map((item) => (
                          <li key={item.id || `${order.id}-${item.product_id}`}>
                            {item.name} - quantity: {item.quantity}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="cart-page__item-category">
                        No item details available.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
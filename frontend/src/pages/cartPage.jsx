import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../api/cartApi";
import "../styles/cart.css";

function CartPage() {
  const navigate = useNavigate();

  const [cart, setCart] = useState({ cartId: null, items: [] });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const loadCart = async () => {
    try {
      const data = await getCart();
      setCart(data);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to load cart.");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantityChange = async (itemId, quantity) => {
    try {
      await updateCartItem(itemId, Number(quantity));
      await loadCart();
      setSuccessMessage("Cart updated successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to update cart item.");
      setSuccessMessage("");
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await removeCartItem(itemId);
      await loadCart();
      setSuccessMessage("Item removed from cart.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to remove item from cart.");
      setSuccessMessage("");
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      await loadCart();
      setSuccessMessage("Cart cleared successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to clear cart.");
      setSuccessMessage("");
    }
  };

  const handleCreateOrder = () => {
    navigate("/order-confirmation");
  };

  const totalPrice = cart.items.reduce((sum, item) => {
    return sum + Number(item.price) * Number(item.quantity);
  }, 0);

  return (
    <div className="cart-page">
      <div className="cart-page__card">
        <h1 className="cart-page__title">Your cart</h1>

        {errorMessage && <p className="cart-page__error">{errorMessage}</p>}
        {successMessage && (
          <p className="cart-page__success">{successMessage}</p>
        )}

        {cart.items.length === 0 ? (
          <p className="cart-page__empty">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-page__list">
              {cart.items.map((item) => (
                <div key={item.id} className="cart-page__item">
                  <div className="cart-page__info">
                    <h3 className="cart-page__item-title">{item.name}</h3>
                    <p className="cart-page__item-category">{item.category}</p>
                    <p className="cart-page__item-price">${item.price}</p>
                  </div>

                  <div className="cart-page__actions">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      className="cart-page__input"
                      onChange={(event) =>
                        handleQuantityChange(item.id, event.target.value)
                      }
                    />

                    <button
                      type="button"
                      className="cart-page__button"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-page__footer">
              <p className="cart-page__total">
                Total: ${totalPrice.toFixed(2)}
              </p>

              <div className="cart-page__footer-actions">
                <button
                  type="button"
                  className="cart-page__button"
                  onClick={handleClearCart}
                >
                  Clear cart
                </button>

                <button
                  type="button"
                  className="cart-page__button cart-page__button--primary"
                  onClick={handleCreateOrder}
                >
                  Create order
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;
import { useEffect, useState } from "react";
import {
  getAllOrders,
  updateOrderStatus,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} from "../api/adminApi";
import { getProducts } from "../api/productApi";
import "../styles/admin.css";

function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    stockQuantity: "",
    category: "",
  });

  const [editForms, setEditForms] = useState({});

  const loadOrders = async () => {
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch (error) {
      setErrorMessage("Failed to load orders.");
    }
  };

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);

      const preparedEditForms = {};
      data.forEach((product) => {
        preparedEditForms[product.id] = {
          price: product.price,
          stockQuantity: product.stock_quantity,
        };
      });

      setEditForms(preparedEditForms);
    } catch (error) {
      setErrorMessage("Failed to load products.");
    }
  };

  useEffect(() => {
    loadOrders();
    loadProducts();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, status);
      await loadOrders();
      setSuccessMessage("Order status updated successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to update order status.");
      setSuccessMessage("");
    }
  };

  const handleProductFormChange = (event) => {
    const { name, value } = event.target;

    if ((name === "price" || name === "stockQuantity") && Number(value) < 0) {
      return;
    }

    setProductForm((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleCreateProduct = async (event) => {
    event.preventDefault();

    try {
      await createAdminProduct({
        ...productForm,
        price: Number(productForm.price),
        stockQuantity: Number(productForm.stockQuantity),
      });

      setProductForm({
        name: "",
        description: "",
        price: "",
        stockQuantity: "",
        category: "",
      });

      await loadProducts();
      setSuccessMessage("Product created successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to create product.");
      setSuccessMessage("");
    }
  };

  const handleEditFormChange = (productId, field, value) => {
    if ((field === "price" || field === "stockQuantity") && Number(value) < 0) {
      return;
    }

    setEditForms((prevState) => ({
      ...prevState,
      [productId]: {
        ...prevState[productId],
        [field]: value,
      },
    }));
  };

  const handleUpdateProduct = async (product) => {
    try {
      const currentEditForm = editForms[product.id];

      await updateAdminProduct(product.id, {
        name: product.name,
        description: product.description,
        category: product.category,
        price: Number(currentEditForm.price),
        stockQuantity: Number(currentEditForm.stockQuantity),
      });

      await loadProducts();
      setSuccessMessage("Product updated successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to update product.");
      setSuccessMessage("");
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await deleteAdminProduct(productId);
      await loadProducts();
      setSuccessMessage("Product deleted successfully.");
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to delete product.");
      setSuccessMessage("");
    }
  };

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

  return (
    <div className="admin-page">
      <div className="admin-page__card">
        <h1 className="admin-page__title">Admin panel</h1>

        {errorMessage && <p className="admin-page__error">{errorMessage}</p>}
        {successMessage && (
          <p className="admin-page__success">{successMessage}</p>
        )}

        <section className="admin-page__section">
          <h2 className="admin-page__subtitle">Create product</h2>

          <form className="admin-page__form" onSubmit={handleCreateProduct}>
            <input
              type="text"
              name="name"
              placeholder="Product name"
              value={productForm.name}
              onChange={handleProductFormChange}
              className="admin-page__input"
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={productForm.description}
              onChange={handleProductFormChange}
              className="admin-page__input"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              min="0"
              value={productForm.price}
              onChange={handleProductFormChange}
              className="admin-page__input"
            />

            <input
              type="number"
              name="stockQuantity"
              placeholder="Stock quantity"
              min="0"
              value={productForm.stockQuantity}
              onChange={handleProductFormChange}
              className="admin-page__input"
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={productForm.category}
              onChange={handleProductFormChange}
              className="admin-page__input"
            />

            <button type="submit" className="admin-page__button">
              Create product
            </button>
          </form>
        </section>

        <section className="admin-page__section">
          <h2 className="admin-page__subtitle">Products</h2>

          <div className="admin-page__list">
            {products.map((product) => (
              <div key={product.id} className="admin-page__item">
                <div className="admin-page__info">
                  <h3 className="admin-page__item-title">{product.name}</h3>
                  <p className="admin-page__item-text">
                    Category: {product.category}
                  </p>
                  <p className="admin-page__item-text">
                    Description: {product.description}
                  </p>

                  <div className="admin-page__edit-row">
                    <label className="admin-page__label">
                      Price
                      <input
                        type="number"
                        min="0"
                        value={editForms[product.id]?.price ?? ""}
                        onChange={(event) =>
                          handleEditFormChange(
                            product.id,
                            "price",
                            event.target.value
                          )
                        }
                        className="admin-page__input admin-page__input--small"
                      />
                    </label>

                    <label className="admin-page__label">
                      Stock quantity
                      <input
                        type="number"
                        min="0"
                        value={editForms[product.id]?.stockQuantity ?? ""}
                        onChange={(event) =>
                          handleEditFormChange(
                            product.id,
                            "stockQuantity",
                            event.target.value
                          )
                        }
                        className="admin-page__input admin-page__input--small"
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-page__actions admin-page__actions--column">
                  <button
                    type="button"
                    className="admin-page__button"
                    onClick={() => handleUpdateProduct(product)}
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    className="admin-page__button"
                    onClick={() => handleDeleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-page__section">
  <h2 className="admin-page__subtitle">Orders</h2>

  <div className="admin-page__list">
    {orders.map((order) => (
      <div
  key={order.id}
  className={`admin-page__item ${getStatusClass(order.status_id)}`}
>
  <div className="admin-page__info">
    <h3 className="admin-page__item-title">
      Order #{order.id}
    </h3>

    <p className="admin-page__item-text">
      User ID: {order.user_id}
    </p>

    <p className="admin-page__item-text">
      Total: ${Number(order.total_price).toFixed(2)}
    </p>

    <p className="admin-page__item-text">
      Created at: {order.created_at}
    </p>

    <p className="admin-page__item-text">
      Status: {getStatusName(order.status_id)}
    </p>

    <div className="admin-page__order-items">
      <p className="admin-page__order-items-title">Items:</p>

      {order.items && order.items.length > 0 ? (
        <ul className="admin-page__order-items-list">
          {order.items.map((item) => (
            <li key={item.id || `${order.id}-${item.product_id}`}>
              {item.name} - quantity: {item.quantity}
            </li>
          ))}
        </ul>
      ) : (
        <p className="admin-page__item-text">No item details available.</p>
      )}
    </div>
  </div>

  <div className="admin-page__actions">
    <button
      type="button"
      className="admin-page__button"
      onClick={() => handleStatusChange(order.id, "New")}
    >
      New
    </button>

    <button
      type="button"
      className="admin-page__button"
      onClick={() => handleStatusChange(order.id, "Paid")}
    >
      Paid
    </button>

    <button
      type="button"
      className="admin-page__button"
      onClick={() => handleStatusChange(order.id, "Shipped")}
    >
      Shipped
    </button>

    <button
      type="button"
      className="admin-page__button"
      onClick={() => handleStatusChange(order.id, "Completed")}
    >
      Completed
    </button>

    <button
      type="button"
      className="admin-page__button"
      onClick={() => handleStatusChange(order.id, "Cancelled")}
    >
      Cancelled
    </button>
  </div>
</div>
    ))}
  </div>
</section>
      </div>
    </div>
  );
}

export default AdminPage;
import { Link } from "react-router-dom";

function ProductCard({ product, isUser = false }) {
  const productLink = isUser
    ? `/user/products/${product.id}`
    : `/products/${product.id}`;

  return (
    <div className="product-card">
      <h3 className="product-card__title">{product.name}</h3>

      <p className="product-card__category">{product.category}</p>

      <p className="product-card__price">${product.price}</p>

      <p className="product-card__stock">
        In stock: {product.stock_quantity}
      </p>

      <Link to={productLink} className="product-card__button">
        View details
      </Link>
    </div>
  );
}

export default ProductCard;
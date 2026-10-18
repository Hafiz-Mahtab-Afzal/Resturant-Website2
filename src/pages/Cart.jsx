import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContent, asset } from '../content/content.js';
import {
  allPurchasableItems,
  formatPrice,
  getCart,
  parsePrice,
  priceSample,
  saveCart,
} from '../lib/cart.js';

export default function Cart() {
  const content = useContent();
  const navigate = useNavigate();
  const [cart, setCart] = useState(getCart);

  const items = useMemo(() => allPurchasableItems(content), [content]);
  const sample = priceSample(items);

  const update = (next) => {
    saveCart(next);
    setCart(next);
  };

  const rows = cart
    .map((entry) => {
      const item = items.find((i) => i.id === entry.id);
      return item ? { ...entry, item, subtotal: parsePrice(item.price) * entry.qty } : null;
    })
    .filter(Boolean);

  const subtotal = rows.reduce((sum, row) => sum + row.subtotal, 0);
  // Shipping is always free in this template, so the total equals the subtotal.
  const total = subtotal;

  const changeQty = (id, delta) =>
    update(
      cart.map((c) => (c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c))
    );

  const remove = (id) => update(cart.filter((c) => c.id !== id));

  return (
    <>
      {/* BREADCRUMB SECTION */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Cart Page</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Cart Page</span>
          </div>
        </div>
      </div>

      {/* CART SECTION */}
      <div className="ul-container ul-section-spacing">
        <div className="cart-top">
          <div className="table-responsive">
            <table className="ul-cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody id="cart-tbody">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>
                      Your cart is empty. <a href="/shop">Browse the menu</a>
                    </td>
                  </tr>
                ) : (
                  rows.map(({ id, qty, item, subtotal: rowSubtotal }) => (
                    <tr data-id={id} key={id}>
                      <td>
                        <div className="ul-cart-product">
                          <a href={`/shop-details?item=${id}`} className="ul-cart-product-img">
                            <img src={asset(item.image)} alt="Product" />
                          </a>
                          <a href={`/shop-details?item=${id}`} className="ul-cart-product-title">
                            {item.title}
                          </a>
                        </div>
                      </td>
                      <td>
                        <span className="ul-cart-item-price">{item.price}</span>
                      </td>
                      <td>
                        <div className="ul-shop-details-quantity mt-0">
                          <form
                            action="#"
                            className="ul-product-quantity-wrapper"
                            onSubmit={(e) => e.preventDefault()}
                          >
                            <input
                              type="number"
                              className="ul-product-quantity"
                              value={qty}
                              min="1"
                              readOnly
                            />
                            <div className="btns">
                              <button
                                type="button"
                                className="quantityIncreaseButton cart-qty-inc"
                                onClick={() => changeQty(id, 1)}
                              >
                                <i className="flaticon-plus"></i>
                              </button>
                              <button
                                type="button"
                                className="quantityDecreaseButton cart-qty-dec"
                                onClick={() => changeQty(id, -1)}
                              >
                                <i className="flaticon-minus-1"></i>
                              </button>
                            </div>
                          </form>
                        </div>
                      </td>
                      <td>
                        <span className="ul-cart-item-subtotal">
                          {formatPrice(rowSubtotal, sample)}
                        </span>
                      </td>
                      <td>
                        <div className="ul-cart-item-remove">
                          <button className="cart-remove-btn" onClick={() => remove(id)}>
                            <i className="flaticon-close"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="cart-bottom">
          <div className="ul-cart-expense-overview">
            <h3 className="ul-cart-expense-overview-title">Subtotal</h3>
            <div className="middle">
              <div className="single-row">
                <span className="inner-title">Subtotal</span>
                <span className="number" id="cart-subtotal">
                  {formatPrice(subtotal, sample)}
                </span>
              </div>
              <div className="single-row">
                <span className="inner-title">Shipping Fee</span>
                <span className="number" id="cart-shipping">
                  Free
                </span>
              </div>
            </div>
            <div className="bottom">
              <div className="single-row">
                <span className="inner-title">Total</span>
                <span className="number" id="cart-total">
                  {formatPrice(total, sample)}
                </span>
              </div>
              <button
                className="ul-cart-checkout-direct-btn"
                id="cart-checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                CHECKOUT
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

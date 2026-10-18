import { useMemo } from 'react';
import { useContent } from '../content/content.js';
import {
  allPurchasableItems,
  formatPrice,
  getCart,
  parsePrice,
  priceSample,
} from '../lib/cart.js';

export default function Checkout() {
  const content = useContent();
  const items = useMemo(() => allPurchasableItems(content), [content]);
  const sample = priceSample(items);

  const rows = getCart()
    .map((entry) => {
      const item = items.find((i) => i.id === entry.id);
      return item ? { ...entry, item, subtotal: parsePrice(item.price) * entry.qty } : null;
    })
    .filter(Boolean);

  // Shipping is always free in this template, so the total equals the subtotal.
  const subtotal = rows.reduce((sum, row) => sum + row.subtotal, 0);

  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Checkout Page</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Checkout Page</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* CHECKOUT SECTION START */}
      <div className="ul-container ul-section-spacing">
        <h3 className="ul-checkout-title">Billing Details</h3>
        <form action="#" className="ul-checkout-form" onSubmit={(e) => e.preventDefault()}>
          <div className="row ul-bs-row row-cols-2 row-cols-xxs-1">
            {/* left side / checkout form */}
            <div className="col">
              <div className="row row-cols-lg-2 row-cols-1 ul-bs-row">
                {/* first name */}
                <div className="form-group">
                  <label htmlFor="firstname">First Name*</label>
                  <input type="text" name="firstname" id="firstname" placeholder="Enter Your First Name" />
                </div>
                {/* last name */}
                <div className="form-group">
                  <label htmlFor="lastname">Last Name*</label>
                  <input type="text" name="lastname" id="lastname" placeholder="Enter Your First Name" />
                </div>
                {/* company name */}
                <div className="form-group">
                  <label htmlFor="companyname">Company Name</label>
                  <input type="text" name="companyname" id="companyname" placeholder="Enter Your Company Name" />
                </div>
                {/* country */}
                {/* country */}
                <div className="form-group ul-checkout-country-wrapper">
                  <label htmlFor="ul-checkout-country">Country*</label>
                  <select name="country" id="ul-checkout-country">
                    <option data-placeholder="true">Select Country</option>
                    <option value="2">United States</option>
                    <option value="3">United Kingdom</option>
                    <option value="4">Germany</option>
                    <option value="5">France</option>
                    <option value="6">India</option>
                  </select>
                </div>
                {/* address 1 */}
                <div className="form-group">
                  <label htmlFor="address1">Street Address*</label>
                  <input type="text" name="address1" id="address1" placeholder="1837 E Homer M Adams Pkwy" />
                </div>
                {/* address 2 */}
                <div className="form-group">
                  <label htmlFor="address2">Address 2*</label>
                  <input type="text" name="address2" id="address2" placeholder="1837 E Homer M Adams Pkwy" />
                </div>
                {/* city */}
                <div className="form-group">
                  <label htmlFor="city">City or Town*</label>
                  <input type="text" name="city" id="city" placeholder="Enter Your City or Town" />
                </div>
                {/* state */}
                <div className="form-group">
                  <label htmlFor="state">State*</label>
                  <input type="text" name="state" id="state" placeholder="Enter Your State" />
                </div>
                {/* postcode */}
                <div className="form-group">
                  <label htmlFor="zipcode">ZIP Code*</label>
                  <input type="text" name="zipcode" id="zipcode" placeholder="Enter Your Postcode" />
                </div>
                {/* phone */}
                <div className="form-group">
                  <label htmlFor="phone">Phone*</label>
                  <input type="text" name="phone" id="phone" placeholder="Enter Your Phone Number" />
                </div>
                {/* email */}
                <div className="form-group col-lg-12">
                  <label htmlFor="email">Email Address*</label>
                  <input type="email" name="email" id="email" placeholder="Enter Your Email" />
                </div>
              </div>
            </div>
            {/* right side / different address */}
            <div className="col">
              <div className="form-group">
                <label htmlFor="ul-checkout-different-address-field">Shift to A Different Address</label>
                <textarea name="different-address" id="ul-checkout-different-address-field" placeholder="2801 Lafayette Blvd, Norfolk, Vermont 23509, united state"></textarea>
              </div>
              {/* different address checkbox */}
              <div className="ul-checkout-payment-methods">
                <div className="form-group">
                  <label htmlFor="payment-option-1">
                    <input type="radio" name="payment-methods" id="payment-option-1" hidden defaultChecked />
                    <span className="ul-radio-wrapper"></span>
                    <span className="ul-checkout-payment-method">
                      <span className="title">Direct Bank Transfer</span>
                      <span className="descr">
                        Neque porro est qui dolorem ipsum quia quaed inventor veritatis et quasi architecto beatae vitae dicta sunt explicabo. Aelltes port lacus quis enim var sed efficitur
                      </span>
                    </span>
                  </label>
                </div>
                <div className="form-group">
                  <label htmlFor="payment-option-2">
                    <input type="radio" name="payment-methods" id="payment-option-2" hidden />
                    <span className="ul-radio-wrapper"></span>
                    <span className="ul-checkout-payment-method">
                      <span className="title">Ship To A Different Address?</span>
                    </span>
                  </label>
                </div>
                <button type="submit" className="ul-checkout-form-btn">Place Your Order</button>
              </div>
            </div>
          </div>
        </form>
        {/* bill summary */}
        <div className="row ul-bs-row row-cols-2 row-cols-xxs-1">
          <div className="ul-checkout-bill-summary">
            <h4 className="ul-checkout-bill-summary-title">Your Order</h4>
            <div>
              <div className="ul-checkout-bill-summary-header">
                <span className="left">Product</span>
                <span className="right">Sub Total</span>
              </div>
              <div className="ul-checkout-bill-summary-body" id="checkout-summary-body">
                {rows.map(({ id, qty, item, subtotal: rowSubtotal }) => (
                  <div className="single-row" key={id}>
                    <span className="left">
                      {item.title} x {qty}
                    </span>
                    <span className="right">{formatPrice(rowSubtotal, sample)}</span>
                  </div>
                ))}
                <div className="single-row">
                  <span className="left">Sub Total</span>
                  <span className="right">{formatPrice(subtotal, sample)}</span>
                </div>
                <div className="single-row">
                  <span className="left">Shipping</span>
                  <span className="right">Free</span>
                </div>
              </div>
              <div className="ul-checkout-bill-summary-footer ul-checkout-bill-summary-header">
                <span className="left">Total</span>
                <span className="right" id="checkout-total">
                  {formatPrice(subtotal, sample)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CHECKOUT SECTION END */}
    </>
  );
}

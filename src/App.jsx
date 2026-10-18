import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './layout/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Shop from './pages/Shop.jsx';
import ShopDetails from './pages/ShopDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Menu1 from './pages/Menu1.jsx';
import Menu2 from './pages/Menu2.jsx';
import Reservation from './pages/Reservation.jsx';
import Services from './pages/Services.jsx';
import Chef from './pages/Chef.jsx';
import Gallery from './pages/Gallery.jsx';
import Testimonials from './pages/Testimonials.jsx';
import Faq from './pages/Faq.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop-details" element={<ShopDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/menu-1" element={<Menu1 />} />
        <Route path="/menu-2" element={<Menu2 />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/services" element={<Services />} />
        <Route path="/chef" element={<Chef />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Deals from "./pages/Deals";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

export default function App() {
  const [cart, setCart] = useState([]);
  const [notif, setNotif] = useState(""); // notif sukses

  const addToCart = (game) => {
    const exist = cart.find((item) => item.dealID === game.dealID);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.dealID === game.dealID
            ? { ...item, qty: (item.qty || 1) + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...game, qty: 1 }]);
    }
  };

  const removeFromCart = (dealID) => {
    setCart(cart.filter((item) => item.dealID !== dealID));
  };

  const increaseQty = (dealID) => {
    setCart(
      cart.map((item) =>
        item.dealID === dealID ? { ...item, qty: (item.qty || 1) + 1 } : item,
      ),
    );
  };

  const decreaseQty = (dealID) => {
    setCart(
      cart
        .map((item) =>
          item.dealID === dealID ? { ...item, qty: (item.qty || 1) - 1 } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  // fungsi checkout
  const handleCheckout = (navigate) => {
    setCart([]); // kosongkan cart
    setNotif("Pembayaran berhasil! ");
    navigate("/"); // 
    setTimeout(() => setNotif(""), 3000);
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} notif={notif} />}
        />
        <Route path="/deals" element={<Deals addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          }
        />
        <Route
          path="/checkout"
          element={<Checkout cart={cart} handleCheckout={handleCheckout} />}
        />
      </Routes>
    </Router>
  );
}

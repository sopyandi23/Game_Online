import { useNavigate } from "react-router-dom";

export default function Checkout({ cart, handleCheckout }) {
  const navigate = useNavigate();
  const total = cart.reduce(
    (acc, item) => acc + Number(item.salePrice) * (item.qty || 1),
    0,
  );

  return (
    <div className="container mt-4">
      <h2>Checkout 💳</h2>

      {cart.length === 0 ? (
        <p>Keranjang kosong, tidak bisa checkout</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {cart.map((item) => (
              <li
                key={item.dealID}
                className="list-group-item d-flex justify-content-between"
              >
                <div>
                  <h6>{item.title}</h6>
                  <small>total: {item.qty || 1}</small>
                </div>
                <span>
                  ${(Number(item.salePrice) * (item.qty || 1)).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <h4>Total: ${total.toFixed(2)}</h4>

          <button
            className="btn btn-success w-100 mt-3"
            onClick={() => handleCheckout(navigate)}
          >
            Bayar Sekarang
          </button>
        </>
      )}
    </div>
  );
}

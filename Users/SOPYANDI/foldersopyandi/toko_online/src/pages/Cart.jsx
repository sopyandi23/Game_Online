import { Link } from "react-router-dom";

export default function Cart({
  cart,
  removeFromCart,
  increaseQty,
  decreaseQty,
}) {
  const total = cart.reduce((acc, item) => {
    return acc + Number(item.salePrice) * (item.qty || 1);
  }, 0);

  return (
    <div className="container mt-4">
      <h2>Keranjang 🛒</h2>

      {cart.length === 0 ? (
        <p>Keranjang masih kosong</p>
      ) : (
        <>
          <div className="row">
            {cart.map((game) => (
              <div className="col-md-3 mb-4" key={game.dealID}>
                <div className="card h-100">
                  <img src={game.thumb} className="card-img-top" alt="game" />
                  <div className="card-body">
                    <h6>{game.title}</h6>
                    <p className="text-danger">${game.salePrice}</p>

                    <div className="d-flex justify-content-between mb-2">
                      <button
                        onClick={() => decreaseQty(game.dealID)}
                        className="btn btn-sm btn-secondary"
                      >
                        -
                      </button>
                      <span>{game.qty || 1}</span>
                      <button
                        onClick={() => increaseQty(game.dealID)}
                        className="btn btn-sm btn-secondary"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(game.dealID)}
                      className="btn btn-danger w-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h4>Total: ${total.toFixed(2)}</h4>

          <Link to="/checkout" className="btn btn-success mt-3">
            Checkout
          </Link>
        </>
      )}
    </div>
  );
}

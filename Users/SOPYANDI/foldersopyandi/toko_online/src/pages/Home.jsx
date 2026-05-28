import { useEffect, useState } from "react";

export default function Home({ addToCart, notif }) {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("https://www.cheapshark.com/api/1.0/deals?pageSize=8")
      .then((res) => res.json())
      .then((data) => setGames(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Game Terpopuler 🎮</h2>

      
      {notif && (
        <div className="alert alert-success" role="alert">
          {notif}
        </div>
      )}

      <div className="row">
        {games.map((game) => (
          <div className="col-md-3 mb-4" key={game.dealID}>
            <div className="card h-100">
              <img src={game.thumb} className="card-img-top" alt="game" />
              <div className="card-body">
                <h6>{game.title}</h6>
                <p className="text-danger">${game.salePrice}</p>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => addToCart(game)}
                >
                  + Keranjang
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

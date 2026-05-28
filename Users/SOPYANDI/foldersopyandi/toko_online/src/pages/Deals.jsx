import { useEffect, useState } from "react";

export default function Deals({ addToCart }) {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://www.cheapshark.com/api/1.0/deals")
      .then((res) => res.json())
      .then((data) => setGames(data));
  }, []);

  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-4">
      <h2>List Game Deals</h2>

      <input
        type="text"
        className="form-control my-3"
        placeholder="Cari game..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filteredGames.map((game) => (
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

import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home">

      <div className="hero">

        <h1>Welcome to BookBox</h1>

        <p>
          Discover your favorite and purposefull valuable and meaningful books treasure online at affordable prices.
        </p>

        <button
          onClick={() => navigate("/books")}
        >
          Shop Now
        </button>

      </div>

    </div>
  );
}

export default Home;
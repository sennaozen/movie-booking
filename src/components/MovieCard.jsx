import { useState } from "react";
import PropTypes from "prop-types";

function MovieCard({ title, price }) {

  // Store the selected ticket quantity
  const [quantity, setQuantity] = useState(0);

  // Increase ticket quantity
  const increase = () => {
    setQuantity(current => Math.min(current + 1, 5));
  };

  // Decrease ticket quantity
  const decrease = () => {
    setQuantity(current => Math.max(current - 1, 0));
  };

  // Reset ticket quantity
  const reset = () => {
    setQuantity(0);
  };

  // Calculate total price
  const totalPrice = price * quantity;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-80">

      <h2 className="text-2xl font-bold mb-3">
        {title}
      </h2>

      <p className="text-gray-600">
        Ticket Price: €{price}
      </p>

      <p className="text-lg font-bold mt-4">
        Selected Tickets: {quantity}
      </p>

      <div className="flex gap-2 mt-4">

        <button
          onClick={increase}
          disabled={quantity === 5}
          className="bg-green-600 text-white px-3 py-2 rounded disabled:opacity-40 hover:bg-green-700"
        >
          Increase
        </button>

        <button
          onClick={decrease}
          disabled={quantity === 0}
          className="bg-red-600 text-white px-3 py-2 rounded disabled:opacity-40 hover:bg-red-700"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="bg-gray-600 text-white px-3 py-2 rounded hover:bg-gray-700"
        >
          Reset
        </button>

      </div>

      <p className="font-bold text-lg mt-4">
        Total Price: €{totalPrice}
      </p>

      {quantity === 0 ? (
        <p className="text-gray-500 mt-3">
          No tickets selected
        </p>
      ) : quantity === 5 ? (
        <p className="text-red-600 mt-3">
          Booking limit reached
        </p>
      ) : (
        <p className="text-green-600 mt-3">
          Tickets selected
        </p>
      )}

    </div>
  );
}

// Define prop types
MovieCard.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default MovieCard;
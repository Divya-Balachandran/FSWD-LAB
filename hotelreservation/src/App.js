import React from "react";
import "./App.css";

function App() {
  const bookHotel = () => {
    let name = prompt("Enter Customer Name:");

    if (!name) {
      alert("Please enter your name");
      return;
    }

    let hotelName = prompt("Enter Hotel Name:");

    if (!hotelName) {
      alert("Please enter hotel name");
      return;
    }

    let days = prompt("Enter Number of Days:");

    if (!days || isNaN(days) || Number(days) <= 0) {
      alert("Please enter valid number of days");
      return;
    }

    let confirmBooking = window.confirm(
      "Do you want to confirm your hotel reservation?"
    );

    if (confirmBooking) {
      alert(
        "Hotel Reservation Successful!\n" +
        "Customer: " + name +
        "\nHotel: " + hotelName +
        "\nDays: " + days
      );
    } else {
      alert("Reservation Cancelled");
    }
  };

  return (
    <div className="container">
      <h1>Hotel Reservation</h1>

      <p>Book your hotel room easily.</p>

      <button onClick={bookHotel}>Book Hotel</button>
    </div>
  );
}

export default App;
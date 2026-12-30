import React from "react";
import "./App.css";

function App() {
  const bookTicket = () => {
    let name = prompt("Enter Passenger Name:");

    if (!name) {
      alert("Please enter your name");
      return;
    }

    let destination = prompt("Enter Destination:");

    if (!destination) {
      alert("Please enter destination");
      return;
    }

    let tickets = prompt("Enter Number of Tickets:");

    if (!tickets || isNaN(tickets) || Number(tickets) <= 0) {
      alert("Please enter a valid number of tickets");
      return;
    }

    let confirmBooking = window.confirm(
      "Do you want to confirm your flight booking?"
    );

    if (confirmBooking) {
      alert(
        "Booking Successful!\nPassenger: " +
          name +
          "\nDestination: " +
          destination +
          "\nTickets: " +
          tickets
      );
    } else {
      alert("Booking Cancelled");
    }
  };

  return (
    <div className="container">
      <h1>Flight Ticket Booking</h1>

      <p>Book your flight tickets easily.</p>

      <button onClick={bookTicket}>Book Ticket</button>
    </div>
  );
}

export default App;
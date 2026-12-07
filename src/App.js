import React, { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';
import movieData from './data/movies';

function App() {
  const [movies, setMovies] = useState(movieData);
  const [myTickets, setMyTickets] = useState([]);
  const [ticketCount, setTicketCount] = useState(0);

  function buyTicket(movieId) {
    const selectedMovie = movies.find(function (movie) {
      return movie.id === movieId;
    });

    if (selectedMovie.availableTickets === 0) {
      return;
    }

    setMovies(movies.map(function (movie) {
      if (movie.id === movieId) {
        const ticketsLeft = movie.availableTickets - 1;
        let status = 'AVAILABLE';

        if (ticketsLeft === 0) {
          status = 'OUT OF STOCK';
        }

        return {
          ...movie,
          availableTickets: ticketsLeft,
          soldTickets: movie.soldTickets + 1,
          status: status,
        };
      }

      return movie;
    }));

    const previousTicket = myTickets.find(function (ticket) {
      return ticket.movieId === movieId;
    });

    if (previousTicket) {
      setMyTickets(myTickets.map(function (ticket) {
        if (ticket.movieId === movieId) {
          return { ...ticket, quantity: ticket.quantity + 1 };
        }

        return ticket;
      }));
    } else {
      setMyTickets(myTickets.concat({
        movieId: selectedMovie.id,
        movieName: selectedMovie.name,
        quantity: 1,
        ticketPrice: selectedMovie.price,
      }));
    }

    setTicketCount(ticketCount + 1);
  }

  return (
    <div id="home">
      <Header ticketCount={ticketCount} />
      <main>
        <Banner />
        <MovieList movies={movies} onBuyTicket={buyTicket} />
        <MyTickets tickets={myTickets} ticketCount={ticketCount} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

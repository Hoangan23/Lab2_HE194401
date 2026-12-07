import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList(props) {
  return (
    <Container id="movies" className="py-4">
      <h2 id="now-showing" className="mb-4">NOW SHOWING</h2>
      <Row className="g-4">
        {props.movies.map(function (movie) {
          return (
            <Col key={movie.id} xs={12} md={6} lg={4}>
              <MovieCard movie={movie} onBuyTicket={props.onBuyTicket} />
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}

export default MovieList;

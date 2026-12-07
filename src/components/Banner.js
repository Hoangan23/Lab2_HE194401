import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../../banner1.jpg';
import banner2 from '../../banner2.jpg';
import banner3 from '../../banner3.jpg';

function Banner() {
  return (
    <Carousel controls indicators>
      <Carousel.Item>
        <img className="banner-image" src={banner1} alt="Movie promotion" />
        <Carousel.Caption>
          <h2>DISCOVER YOUR MOVIE</h2>
          <p>Enjoy the latest movies and exciting cinema experiences.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="banner-image" src={banner2} alt="Special ticket offers" />
        <Carousel.Caption>
          <h2>SPECIAL MOVIE TICKET</h2>
          <p>Get special offers when booking your favorite movie tickets.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img className="banner-image" src={banner3} alt="Book movie tickets" />
        <Carousel.Caption>
          <h2>BOOK YOUR TICKETS NOW</h2>
          <p>Choose your favorite movie and book your tickets today.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;

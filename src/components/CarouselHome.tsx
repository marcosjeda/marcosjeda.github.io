import Carousel from 'react-bootstrap/Carousel';
import img1 from '@assets/img/slide-1.jpg'

function CarouselHome() {
  return (
    <div className='carousel-main'>
          <Carousel controls={false}>
            <Carousel.Item interval={100000}>
              <div style={{minHeight:'600px'}}>
                  <img src={img1} alt="slide1"/>
              </div>
              <Carousel.Caption>
                  <div className='caption-container'>
                      <h3>First slide label</h3>
                      <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                  </div>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item interval={50000}>
              <div style={{minHeight:'600px'}}>
                  Hola mundo
              </div>
              <Carousel.Caption>
                  <div className='caption-container'>
                      <h3>Second slide label</h3>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                  </div>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <div style={{minHeight:'600px'}}>
                  Hola mundo
              </div>
              <Carousel.Caption>
                  <div className='caption-container'>
                      <h3>Third slide label</h3>
                      <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
                  </div>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
    </div>
  );
}

export default CarouselHome;
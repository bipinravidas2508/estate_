import React from "react";

const About = () => {
  return (
    <>
      <section id="aboutUs_Mini">
        <div className="first_container">
          <div className="content">
          <h1>ABOUT US</h1>
          <p>
          We specialize in offering premium luxury rentals in the most breathtaking locations, from scenic mountains to serene coastlines. Our mission is to provide unmatched comfort, elegance, and world-class hospitality. Experience a stay like never before!

          With handpicked properties, exceptional service, and a commitment to excellence, we ensure every stay is truly special. Whether you're seeking a peaceful retreat or an adventurous escape, we have the perfect home for you. Discover luxury redefined! 
          </p>
          </div>
          <button>We strive to offer you best possible homes to stay!</button>
        </div>
        <div className="second_container">
          <div className="image_1">
            <img src="/people.jpg" alt="people" />
          </div>
          <div className="image_2">
            <img src="people2.jpg" alt="people2" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;

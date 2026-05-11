import React from "react";
import AboutComponentMini from "../../SubComponents/About";
const AboutUs = () => {
  return (
    <section id="aboutPage" className="page">
      <div className="container">
        <img src="/about.jpg" alt="about" />
        <div className="content">
          <h3>Your peace of mind, our priority!</h3>
          <p>At Regal Retreats, we redefine luxury by offering handpicked, premium stays in the most breathtaking locations. From serene mountain escapes to stunning coastal getaways, our properties are designed for comfort, elegance, and unforgettable experiences.</p>
          <p>We are committed to delivering world-class hospitality with top-tier amenities and personalized services. Whether you're seeking a peaceful retreat or an adventurous vacation, we ensure every stay is seamless and extraordinary.</p>
          <p>With a passion for excellence, we carefully curate our properties to provide the finest accommodations, blending style, sophistication, and relaxation. Discover the art of luxury living with Regal Retreats! </p>
        </div>
      </div>
      <AboutComponentMini />
    </section>
  );
};

export default AboutUs;

import React from 'react';
import Image from 'next/image';

const AboutPage = () => {
  return (
    <div className="about-container">
      <h1>About Our Beauty Salon</h1>
      <div className="about-content">
        <div className="about-text">
          <p>
            Welcome to our Beauty Salon, your sanctuary for relaxation and rejuvenation. 
            Our team of experienced professionals is dedicated to providing you with the highest quality of service, 
            from hair styling and nail art to skincare and massage therapy.
          </p>
          <p>
            We believe in using only the best products to ensure you look and feel your best. 
            Our mission is to create a welcoming and luxurious environment where you can escape the stresses of daily life 
            and indulge in some well-deserved pampering.
          </p>
          <p>
            Come and experience the difference at our salon. We look forward to welcoming you!
          </p>
        </div>
        <div className="about-image">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwQ4MM73dSlkh0hfXexjBNGRaLS-9k8PADvg&s" alt="About Us" width={400} height={400} />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

import React from 'react';

// Card component to display an image
const Card = ({ imgSrc, alt }) => {
  return (
    <div className="card">
      <img src="AmeerMuawia.png" alt="Ameer Muawia" />
      <h2>Certificate</h2>
      <p>This certifies that Ameer Muawia has completed the course.</p>
    </div>
  );
};

export default Card;

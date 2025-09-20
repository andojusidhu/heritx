import React from 'react';

const Card = ({ title, description, icon, children }) => {
  return (
    <div className="card fade-in">
      {icon && <div className="card-icon">{icon}</div>}
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {description && <p className="card-description">{description}</p>}
        {children}
      </div>
    </div>
  );
};

export default Card;
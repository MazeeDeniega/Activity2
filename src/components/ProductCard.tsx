import React from "react";

interface ProductCard {
  productName: string;
  price: string;
  description: string;
  imageUrl: string; 
}

const ProductCard: React.FC<ProductCard> = ({ productName, price, description, imageUrl}) => {
  return (
    <div className="card mb-3 shadow">
    <img src={imageUrl} className="card-img-top" alt={productName} />
      <div className="card-body">
        <h5 className="card-title">{productName}</h5>
        <h6 className="card-subtitle mb-2 text-success">Price: {price}</h6>
        <p className="card-text">{description}</p>
      </div>
    </div>
  );
};

export default ProductCard;

import React from "react";

interface ProductCardProps {
  productName: string;
  price: string;
  description: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ productName, price, description }) => {
  return (
    <div className="card mb-3 shadow">
      <div className="card-body">
        <h5 className="card-title">{productName}</h5>
        <h6 className="card-subtitle mb-2 text-success">Price: {price}</h6>
        <p className="card-text">{description}</p>
        <button className="btn btn-primary">Buy Now</button>
      </div>
    </div>
  );
};

export default ProductCard;

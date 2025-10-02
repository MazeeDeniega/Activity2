import React from "react";

interface AlertBoxProps {
  title: string;
  message: string;
  type: "success" | "warning" | "danger";
}

const AlertBox: React.FC<AlertBoxProps> = ({ title, message, type = "success"}) => {
  return (
    <div className={`alert alert-${type} mb-3`} role="alert">
      <h4 className="alert-heading">{title}</h4>
      <p>{message}</p>
    </div>
  );
};

export default AlertBox;

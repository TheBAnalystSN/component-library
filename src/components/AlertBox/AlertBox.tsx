import React from "react";

interface AlertBoxProps {
  message: string;
  type?: "success" | "error" | "warning" | "info";
}

const AlertBox: React.FC<AlertBoxProps> = ({ message, type = "info" }) => {
  return (
    <div className={`alert alert-${type}`}>
      {message}
    </div>
  );
};

export default AlertBox;

import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const to_the_main_fn = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>404 ERROR</h1>
      <button onClick={to_the_main_fn}>Go to the main page...</button>
    </div>
  );
};

export default NotFound;

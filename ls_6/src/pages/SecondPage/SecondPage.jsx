import React from 'react';
import { useNavigate } from 'react-router-dom';

const SecondPage = () => {
  const navigate = useNavigate();

  const next_page_fn = () => {
    navigate('/detailed');
  };

  const past_page_fn = () => {
    navigate(-1);
  };

  return (
    <div>
      <p>Second page</p>
      <button onClick={next_page_fn}>next page</button>
      <button onClick={past_page_fn}>назад</button>
    </div>
  );
};

export default SecondPage;

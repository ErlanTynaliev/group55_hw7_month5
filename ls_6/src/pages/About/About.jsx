import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  const go_toThe_main_fn = () => {
    navigate('/');
  };

  return (
    <div>
      <p>Группа 55-1 по фронтенду, 5 месяц обучения, всё хорошо</p>
      <button onClick={go_toThe_main_fn}>Bobik</button>
    </div>
  );
};

export default About;

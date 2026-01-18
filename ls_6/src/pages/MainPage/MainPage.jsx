import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import CardUser from "../../components/MainListPage/CardUser/CardUser";
import "./style.css";

const MainPage = () => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  const get_data_fn = async () => {
    const result = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );
    console.log(result.data, "result");
    setList(result.data);
  };

  useEffect(() => {
    get_data_fn();
  }, []);

  // const next_page_fn = () => {
  //   navigate('/second');
  // };

  return (
    <div className="main_list">
      {list.map((item) => {
        return <CardUser item={item} key={item.id} />;
      })}
    </div>
  );
};

export default MainPage;

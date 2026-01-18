import { useNavigate } from "react-router-dom";
import "./style.css";

const CardUser = ({ item }) => {
  const navigate = useNavigate();

  const click_card_fn = () => {
    navigate(`/detailed/${item.id}`, {
      state: item,
    });
  };

  return (
    <div className="card-user" onClick={click_card_fn}>
      <h5>{item.title}</h5>
      <p>{item.body}</p>
    </div>
  );
};

export default CardUser;

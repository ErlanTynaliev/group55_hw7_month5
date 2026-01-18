import { useLocation, useNavigate } from "react-router-dom";

const DetailedPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const back_to_main_fn = () => {
    navigate("/");
  };

  return (
    <div className="card-user">
      <h3>ID карточки: {state.id}</h3>
      <h5>{state.title}</h5>
      <p>{state.body}</p>
      <button onClick={back_to_main_fn}>вернуться к карточкам</button>
    </div>
  );
};

export default DetailedPage;

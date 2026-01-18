import { Routes, Route } from "react-router-dom";
import "./App.css";
// import Counter from './components/Counter/Counter';
// import LoadDocs from './components/LoadDocs/LoadDocs';
import MainPage from "./pages/MainPage/MainPage";
import SecondPage from "./pages/SecondPage/SecondPage";
import DetailedPage from "./pages/DetailedPage/DetailedPage";
import NotFound from "./pages/NotFound/NotFound";
import About from "./pages/About/About";

function App() {
  return (
    <>
      {/* <LoadDocs/>
    <Counter/> */}
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/second" element={<SecondPage />} />
        <Route path="/detailed/:id" element={<DetailedPage />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;

import React, { useEffect,useRef } from "react";
import "./style.css";

const LoadDocs = () => {
  const ref_docs = useRef(null);
  const load_locs_fn = async () => {
    ref_docs.current.click();
    // console.log(ref_docs.current, "ref_docs");
  };

  const focus_docs = useRef(null);
  const focus_docs_fn = () => {
    focus_docs.current.focus();
  };

  const window_focus = useRef(null);
  const window_focus_fn = () => {
  window_focus.current.focus();
  }
  
  useEffect (() => {
    window_focus_fn();
  });

  return (
    <div>
      <h2>Инпут который при нажатии открывает файл</h2>
      <input ref={ref_docs} className="input_docs" type="file" />
      <button onClick={load_locs_fn}>click</button>
      <div>
      <h2>Инпут который при нажатии переводит фокус</h2>
      <input className="second_input" ref={focus_docs} type="text" />
      <button className="second_button" onClick={focus_docs_fn}>123</button>
      </div>
      <div className="third_input">
        <h2>Инпут который автоматически фокусится при открытии страницы</h2>
        <input ref={window_focus} type="text" />
      </div>
    </div>
  );
};

export default LoadDocs;
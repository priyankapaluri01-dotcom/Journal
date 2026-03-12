import "./App.css";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Journal from "./components/Journal";
import Thankyou from "./components/Thankyou";

function App() {
  return (
    <Routes> 
      <Route path="/" element={<Home />} />

      <Route path="/home" element={<Home />} />

      <Route path="/journal" element={<Journal />} />

      <Route path = "thankyou" element={<Thankyou/>}/>

    </Routes> //this is declarative routing where we just gave it what to do and where to go 
  );
}

export default App;
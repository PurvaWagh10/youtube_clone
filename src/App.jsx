import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainBox from "./components/MainBox";

import "./css/App.module.css";

function App() {
  const [toggle, setToggle] = useState(true);

  return (
    <>
      <Navbar toggle={toggle} setToggle={setToggle} />

      <div style={{ display: "flex", marginTop: "60px" }}>
        <Sidebar toggle={toggle} />
        <MainBox />
      </div>
    </>
  );
}

export default App;
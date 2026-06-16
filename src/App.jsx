import React from "react";

import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import Categories from "./components/Categories.jsx";
import Main from "./components/Main.jsx";
import Apply from "./components/Apply.jsx";
import Posted from "./components/Posted.jsx";
import Clients from "./components/Clients.jsx";
import Fouter from "./components/Fouter.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Header />
      <Categories />
      <Main />
      <Apply />
      <Posted />
      <Clients />
      <Fouter />
    </div>
  );
};

export default App;

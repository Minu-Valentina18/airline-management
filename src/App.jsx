import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Create from "./Pages/Create";
import View from "./Pages/View";
import Modify from "./Pages/Modify";
import Delete from "./Pages/Delete";

function App() {

  const defaultData = [
    { code: "6E-", name: "INDIGO", type: "Domestic" },
    { code: "SG-", name: "SPICEJET", type: "Domestic" },
    { code: "AI-", name: "AIR INDIA", type: "International" }
  ];

  const [providers, setProviders] = useState(() => {
    const saved = localStorage.getItem("providers");  //local storage
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem("providers", JSON.stringify(providers));
  }, [providers]);

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={<Create providers={providers} setProviders={setProviders} />}
        />
        <Route
          path="/create"
          element={<Create providers={providers} setProviders={setProviders} />}
        />
        <Route path="/view" element={<View providers={providers} />} />
        <Route
          path="/modify"
          element={<Modify providers={providers} setProviders={setProviders} />}
        />
        <Route
          path="/delete"
          element={<Delete providers={providers} setProviders={setProviders} />}
        />
      </Routes>
    </>
  );
}

export default App;


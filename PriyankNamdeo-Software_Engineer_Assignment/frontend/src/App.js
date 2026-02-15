
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import List from "./List";
import Detail from "./Detail";
import Create from "./Create";

export default function App(){
  return (
    <div style={{padding:20}}>
      <h2>Incident Tracker</h2>
      <Link to="/">Home</Link>
      <Routes>
        <Route path="/" element={<List/>}/>
        <Route path="/incident/:id" element={<Detail/>}/>
        <Route path="/create" element={<Create />} />
      </Routes>
    </div>
  );
}

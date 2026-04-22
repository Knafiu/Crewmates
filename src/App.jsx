import { Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Create from "./components/Create";
import Gallery from "./components/Gallery";
import Detail from "./components/Detail";
import Edit from "./components/Edit";

export default function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/create">Create</Link>
        <Link className="nav-link" to="/gallery">Gallery</Link>
      </nav>

      <main className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/crewmate/:id" element={<Detail />} />
          <Route path="/edit/:id" element={<Edit />} />
        </Routes>
      </main>
    </div>
  );
}
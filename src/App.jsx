
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Vision from "./pages/Vision";
import Investors from "./pages/Investors";
import Technology from "./pages/Technology";
import Team from "./pages/Team";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/team" element={<Team />} />
          <Route path="/investors" element={<Investors />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

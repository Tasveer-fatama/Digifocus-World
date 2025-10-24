import { Routes, Route } from "react-router-dom";
import Navbar from "./navbaar";
import Footer from "./footer";
import Home from "./component/Home/Frontpage.jsx";

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-20 min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;

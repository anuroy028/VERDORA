import CartItem from "./Components/CartItem";
import Homepage from "./Components/Homepage";
import Navbar from "./Components/Navbar";
import ProductCard from "./Components/ProductCard";
import ContextProvider from "./context/ContextProvider";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <ContextProvider>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/product" element={<ProductCard />} />
          <Route path="/cart" element={<CartItem/>}></Route>
        </Routes>
      </Router>
    </ContextProvider>
  );
}

export default App;

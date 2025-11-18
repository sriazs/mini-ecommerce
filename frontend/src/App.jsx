import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductsList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import Login from "../Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route path="/product" element={<ProductsList />} />
        <Route path="/add" element={<AddProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

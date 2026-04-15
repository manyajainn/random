import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddProduct from './pages/product/AddProduct';
import ViewProducts from './pages/product/ViewProducts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ViewProducts />} />
        <Route path="/view-products" element={<ViewProducts />} />
        <Route path="/add-product" element={<AddProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
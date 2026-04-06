import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Cart from './components/Cart';
import MenuGrid from './components/MenuGrid';
import ContactPage from './components/ContactPage';
import OrderConfirmation from './components/OrderConfirmation';

export default function App() {
  return (
    <>
      <Header />
      <Cart />
      <main>
        <Routes>
          <Route path="/" element={<MenuGrid />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/confirmation" element={<OrderConfirmation />} />
        </Routes>
      </main>
    </>
  );
}

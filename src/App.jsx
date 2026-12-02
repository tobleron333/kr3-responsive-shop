import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ShopProvider } from './context/ShopContext';
import { OrderModalProvider } from './components/OrderModal';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import QuizPage from './pages/QuizPage';
import AccountPage from './pages/AccountPage';
import CertificatesPage from './pages/CertificatesPage';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';
import JsCheckPage from './pages/JsCheckPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <ShopProvider>
        <OrderModalProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/order" element={<OrderPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/certificates" element={<CertificatesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="/js-check" element={<JsCheckPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </OrderModalProvider>
      </ShopProvider>
    </ThemeProvider>
  );
}

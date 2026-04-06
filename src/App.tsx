import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import MyPage from './pages/MyPage';
import BrandStory from './pages/BrandStory';
import CustomGuide from './pages/CustomGuide';

export default function App() {
  return (
    <CartProvider>
      <RecentlyViewedProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:type" element={<Category />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/mypage" element={<MyPage />} />
              <Route path="/story" element={<BrandStory />} />
              <Route path="/guide" element={<CustomGuide />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Router>
      </RecentlyViewedProvider>
    </CartProvider>
  );
}

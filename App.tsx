
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Store from './pages/Store';
import ProductDetail from './pages/ProductDetail';
import Success from './pages/Success';
import Checkout from './pages/Checkout';
import Agenda from './pages/Agenda';
import AdminDashboard from './pages/AdminDashboard';
import CartSidebar from './components/CartSidebar';
import ChatAssistant from './components/ChatAssistant';
import Footer from './components/Footer';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
          <Navbar />
          <CartSidebar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/agenda" element={<Agenda />} />
              <Route path="/store" element={<Store />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
            </Routes>
          </main>

          <Footer />
          
          <ChatAssistant />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from './pages/Main/Main';
import ProductType from './pages/ProductType/ProductType';
import './App.module.scss';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Main />} />
                <Route path="/product/:type" element={<ProductType />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
};

export default App;

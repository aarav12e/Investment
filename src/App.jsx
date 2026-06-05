import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import TickerStrip from './components/Layout/TickerStrip';
import Dashboard from './components/Dashboard/Dashboard';
import AIResearch from './components/AIResearch/AIResearch';
import Screener from './components/Screener/Screener';
import CompanyView from './components/CompanyView/CompanyView';
import TechnicalAnalysis from './components/TechnicalAnalysis/TechnicalAnalysis';
import Portfolio from './components/Portfolio/Portfolio';
import NewsHub from './components/News/NewsHub';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <div className="main-area">
          <Header />
          <TickerStrip />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ai-research" element={<AIResearch />} />
              <Route path="/screener" element={<Screener />} />
              <Route path="/company/:symbol" element={<CompanyView />} />
              <Route path="/technical" element={<TechnicalAnalysis />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/news" element={<NewsHub />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

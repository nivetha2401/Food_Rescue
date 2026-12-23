import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FoodRescueProvider } from './context/FoodRescueContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import DonatePage from './pages/DonatePage';
import LogisticsPage from './pages/LogisticsPage';
import DashboardPage from './pages/DashboardPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <FoodRescueProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/rescues" element={<MarketplacePage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="/logistics" element={<LogisticsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/login" element={<AuthPage mode="login" />} />
              <Route path="/register" element={<AuthPage mode="register" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toast />
        </div>
      </BrowserRouter>
    </FoodRescueProvider>
  );
}

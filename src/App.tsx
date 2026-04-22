import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Reservation from './pages/Reservation';
import MyReservations from './pages/MyReservations';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:id" element={<Detail />} />
            <Route path="/reservation/:id" element={<Reservation />} />
            <Route path="/my-reservations" element={<MyReservations />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="container">
            <p>© 2024 서래미투. 서래미투의 다양한 맛집을 소개합니다.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
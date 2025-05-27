import { Outlet } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import { useAuth } from './components/AuthContext';
import './App.css';

function App() {
  const { isReady } = useAuth();

  if (!isReady) {
    return <div className="app-loading">Loading...</div>; // optional loader
  }
  
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;

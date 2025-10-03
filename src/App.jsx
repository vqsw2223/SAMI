import { useState } from 'react';
import Login from './components/Login.jsx';
import Home from './components/Home.jsx';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('home');

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentView('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return <Home user={currentUser} onLogout={handleLogout} onNavigate={handleNavigate} />;
}

export default App;

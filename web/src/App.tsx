import React, { useState } from 'react';
import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { getCurrentUser, logout } from './services/auth.service';
import AuthProvider from './auth/authProvider';
import BoatOverview from './components/boats/boat.overview.component';
import Login from './components/auth/login.component';

const App = () => {
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const logOut = () => {
    logout();
    setCurrentUser(undefined);
  };

  return (
    <div className="App">
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        {currentUser ? (
          <div className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link to={'/'} className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <a href="/login" className="nav-link" onClick={logOut}>
                LogOut
              </a>
            </li>
          </div>
        ) : (
          <div className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link to={'/login'} className="nav-link">
                Login
              </Link>
            </li>
          </div>
        )}
      </nav>
      <AuthProvider>
        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<BoatOverview />} />
            <Route path="/boats" element={<BoatOverview />} />
            <Route
              path="/login"
              element={<Login onLoginCallback={setCurrentUser} />}
            />
          </Routes>
        </div>
      </AuthProvider>
    </div>
  );
};

export default App;

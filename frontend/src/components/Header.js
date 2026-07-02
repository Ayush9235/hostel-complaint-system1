import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  return (
    <header>
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <button onClick={logout}>Logout</button>
      </nav>
    </header>
  );
};

export default Header;

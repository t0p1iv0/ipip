import React from 'react';

const Header = () => {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '20px 30px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ margin: 0, fontSize: '1.8rem' }}>💰 Трекер расходов</h1>
      <p style={{ margin: '5px 0 0 0', opacity: 0.9 }}>Учет и анализ личных финансов</p>
    </header>
  );
};

export default Header;

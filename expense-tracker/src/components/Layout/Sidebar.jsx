import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside style={{
      width: '250px',
      background: '#2c3e50',
      color: 'white',
      padding: '30px 0'
    }}>
      <nav>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          <li>
            <button
              onClick={() => setActiveTab('expenses')}
              style={{
                width: '100%',
                padding: '15px 30px',
                background: activeTab === 'expenses' ? '#3498db' : 'transparent',
                border: 'none',
                color: 'white',
                textAlign: 'left',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'background 0.3s'
              }}
            >
              📝 Расходы
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('statistics')}
              style={{
                width: '100%',
                padding: '15px 30px',
                background: activeTab === 'statistics' ? '#3498db' : 'transparent',
                border: 'none',
                color: 'white',
                textAlign: 'left',
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'background 0.3s'
              }}
            >
              📊 Статистика
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

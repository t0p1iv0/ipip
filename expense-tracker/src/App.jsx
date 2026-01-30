import React from 'react';
import { ExpenseProvider } from './context/ExpenseContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import Statistics from './components/Statistics';

function App() {
  const [activeTab, setActiveTab] = React.useState('expenses');

  return (
    <ExpenseProvider>
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
        <Header />
        <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)' }}>
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
            {activeTab === 'expenses' && (
              <>
                <ExpenseForm />
                <ExpenseTable />
              </>
            )}
            {activeTab === 'statistics' && <Statistics />}
          </main>
        </div>
      </div>
    </ExpenseProvider>
  );
}

export default App;

import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useExpense } from '../context/ExpenseContext';

const Statistics = () => {
  const { statistics } = useExpense();
  const monthNames = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];

  const monthlyData = monthNames.map((month, index) => ({
    month,
    'Текущий год': statistics.byMonthCurrent[index] || 0,
    'Прошлый год': statistics.byMonthLast[index] || 0
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FF6B6B', '#4ECDC4'];

  return (
    <div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0 }}>Текущий год</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3498db' }}>
            {statistics.totalCurrentYear.toFixed(2)} руб.
          </p>
        </div>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0 }}>Прошлый год</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2ecc71' }}>
            {statistics.totalLastYear.toFixed(2)} руб.
          </p>
        </div>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0 }}>Изменение</h3>
          <p style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: statistics.totalCurrentYear > statistics.totalLastYear ? '#e74c3c' : '#2ecc71'
          }}>
            {((statistics.totalCurrentYear - statistics.totalLastYear) / statistics.totalLastYear * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0, marginBottom: '20px' }}>Расходы по месяцам</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value.toFixed(2)} руб.`, 'Сумма']} />
              <Legend />
              <Bar dataKey="Текущий год" fill="#8884d8" />
              <Bar dataKey="Прошлый год" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0, marginBottom: '20px' }}>Динамика расходов</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`${value.toFixed(2)} руб.`, 'Сумма']} />
              <Legend />
              <Line type="monotone" dataKey="Текущий год" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="Прошлый год" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          gridColumn: 'span 2'
        }}>
          <h3 style={{ color: '#2c3e50', marginTop: 0, marginBottom: '20px' }}>Распределение по категориям</h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={statistics.categoryDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statistics.categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value.toFixed(2)} руб.`, 'Сумма']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Statistics;

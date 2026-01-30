import React, { createContext, useContext, useReducer, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const ExpenseContext = createContext();

const expenseReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_EXPENSE':
      return {
        ...state,
        expenses: [...state.expenses, action.payload]
      };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(exp =>
          exp.id === action.payload.id ? { ...exp, ...action.payload.updatedExpense } : exp
        )
      };
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(exp => exp.id !== action.payload)
      };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };
    default:
      return state;
  }
};

const initialState = {
  expenses: [],
  categories: [
    'Продукты',
    'Транспорт',
    'Жилье',
    'Развлечения',
    'Здоровье',
    'Одежда',
    'Образование',
    'Другое'
  ],
  currencies: ['RUB', 'USD', 'EUR', 'GBP'],
  filters: {
    category: '',
    startDate: null,
    endDate: null,
    searchQuery: ''
  }
};

export const ExpenseProvider = ({ children }) => {
  const [storedExpenses, setStoredExpenses] = useLocalStorage('expenses', []);
  const [state, dispatch] = useReducer(expenseReducer, {
    ...initialState,
    expenses: storedExpenses
  });

  useEffect(() => {
    setStoredExpenses(state.expenses);
  }, [state.expenses, setStoredExpenses]);

  const addExpense = (expense) => {
    dispatch({ type: 'ADD_EXPENSE', payload: expense });
  };

  const updateExpense = (id, updatedExpense) => {
    dispatch({ type: 'UPDATE_EXPENSE', payload: { id, updatedExpense } });
  };

  const deleteExpense = (id) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const filteredExpenses = state.expenses.filter(expense => {
    const matchesCategory = !state.filters.category || expense.category === state.filters.category;
    const matchesSearch = !state.filters.searchQuery || 
      expense.name.toLowerCase().includes(state.filters.searchQuery.toLowerCase());
    
    const expenseDate = new Date(expense.date);
    const matchesStartDate = !state.filters.startDate || expenseDate >= state.filters.startDate;
    const matchesEndDate = !state.filters.endDate || expenseDate <= state.filters.endDate;
    
    return matchesCategory && matchesSearch && matchesStartDate && matchesEndDate;
  });

  const getStatistics = () => {
    const currentYear = new Date().getFullYear();
    const lastYear = currentYear - 1;
    
    const currentYearExpenses = state.expenses.filter(
      exp => new Date(exp.date).getFullYear() === currentYear
    );
    const lastYearExpenses = state.expenses.filter(
      exp => new Date(exp.date).getFullYear() === lastYear
    );

    const byCategory = {};
    const byMonthCurrent = Array(12).fill(0);
    const byMonthLast = Array(12).fill(0);

    state.expenses.forEach(exp => {
      const date = new Date(exp.date);
      const year = date.getFullYear();
      const month = date.getMonth();
      
      if (!byCategory[exp.category]) {
        byCategory[exp.category] = 0;
      }
      byCategory[exp.category] += exp.amount;
      
      if (year === currentYear) {
        byMonthCurrent[month] += exp.amount;
      } else if (year === lastYear) {
        byMonthLast[month] += exp.amount;
      }
    });

    return {
      byCategory,
      byMonthCurrent,
      byMonthLast,
      totalCurrentYear: currentYearExpenses.reduce((sum, exp) => sum + exp.amount, 0),
      totalLastYear: lastYearExpenses.reduce((sum, exp) => sum + exp.amount, 0),
      categoryDistribution: Object.entries(byCategory).map(([name, value]) => ({
        name,
        value
      }))
    };
  };

  return (
    <ExpenseContext.Provider value={{
      expenses: filteredExpenses,
      allExpenses: state.expenses,
      categories: state.categories,
      currencies: state.currencies,
      filters: state.filters,
      statistics: getStatistics(),
      addExpense,
      updateExpense,
      deleteExpense,
      setFilters
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within ExpenseProvider');
  }
  return context;
};

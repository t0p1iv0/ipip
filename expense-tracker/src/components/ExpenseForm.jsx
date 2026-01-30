import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { useExpense } from '../context/ExpenseContext';

const validationSchema = Yup.object({
  name: Yup.string()
    .required('Название обязательно')
    .min(2, 'Минимум 2 символа')
    .max(50, 'Максимум 50 символов'),
  amount: Yup.number()
    .required('Сумма обязательна')
    .positive('Сумма должна быть положительной')
    .min(0.01, 'Минимум 0.01'),
  currency: Yup.string().required('Выберите валюту'),
  category: Yup.string().required('Выберите категорию')
});

const ExpenseForm = () => {
  const { addExpense, categories, currencies } = useExpense();
  const [date, setDate] = useState(new Date());

  const handleSubmit = (values, { resetForm }) => {
    const newExpense = {
      id: Date.now(),
      ...values,
      date: date.toISOString().split('T')[0],
      createdAt: new Date().toISOString()
    };
    
    addExpense(newExpense);
    resetForm();
    setDate(new Date());
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      marginBottom: '30px'
    }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '25px', fontSize: '1.8rem' }}>Добавить новый расход</h2>
      <Formik
        initialValues={{
          name: '',
          amount: '',
          currency: 'RUB',
          category: ''
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, values }) => (
          <Form>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '600', fontSize: '14px' }}>
                Название *
              </label>
              <Field
                type="text"
                name="name"
                placeholder="Название чека"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  transition: 'border-color 0.3s'
                }}
              />
              <ErrorMessage name="name">
                {msg => <div style={{ color: '#e74c3c', fontSize: '14px', marginTop: '5px' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '600', fontSize: '14px' }}>
                Дата *
              </label>
              <DatePicker
                selected={date}
                onChange={(date) => setDate(date)}
                dateFormat="dd.MM.yyyy"
                customInput={
                  <input style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'border-color 0.3s'
                  }} />
                }
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '600', fontSize: '14px' }}>
                Сумма *
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Field
                  type="number"
                  name="amount"
                  placeholder="0.00"
                  step="0.01"
                  style={{
                    flex: 1,
                    padding: '12px 15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    transition: 'border-color 0.3s'
                  }}
                />
                <Field
                  as="select"
                  name="currency"
                  style={{
                    width: '120px',
                    padding: '12px 15px',
                    border: '2px solid #e0e0e0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    cursor: 'pointer'
                  }}
                >
                  {currencies.map(currency => (
                    <option key={currency} value={currency}>{currency}</option>
                  ))}
                </Field>
              </div>
              <ErrorMessage name="amount">
                {msg => <div style={{ color: '#e74c3c', fontSize: '14px', marginTop: '5px' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '600', fontSize: '14px' }}>
                Категория *
              </label>
              <Field
                as="select"
                name="category"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }}
              >
                <option value="">Выберите категорию</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </Field>
              <ErrorMessage name="category">
                {msg => <div style={{ color: '#e74c3c', fontSize: '14px', marginTop: '5px' }}>{msg}</div>}
              </ErrorMessage>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '15px 30px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                width: '100%',
                transition: 'transform 0.2s'
              }}
            >
              {isSubmitting ? 'Добавление...' : 'Добавить расход'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ExpenseForm;

import React, { useMemo, useState } from 'react';
import {
  useTable,
  useSortBy,
  useGlobalFilter,
  usePagination
} from 'react-table';
import { useExpense } from '../context/ExpenseContext';

const ExpenseTable = () => {
  const { expenses, categories, deleteExpense, updateExpense, setFilters, filters } = useExpense();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const columns = useMemo(() => [
    {
      Header: 'Название',
      accessor: 'name',
    },
    {
      Header: 'Дата',
      accessor: 'date',
      Cell: ({ value }) => new Date(value).toLocaleDateString('ru-RU')
    },
    {
      Header: 'Сумма',
      accessor: 'amount',
      Cell: ({ row }) => (
        <span>{row.original.amount} {row.original.currency}</span>
      )
    },
    {
      Header: 'Категория',
      accessor: 'category',
    },
    {
      Header: 'Действия',
      accessor: 'id',
      Cell: ({ row }) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => handleEdit(row.original)}
            style={{
              padding: '8px 16px',
              background: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Редактировать
          </button>
          <button
            onClick={() => deleteExpense(row.original.id)}
            style={{
              padding: '8px 16px',
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Удалить
          </button>
        </div>
      )
    }
  ], [deleteExpense]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    nextPage,
    previousPage,
    setPageSize,
    setGlobalFilter,
    state: { pageIndex, pageSize }
  } = useTable(
    {
      columns,
      data: expenses,
      initialState: { pageIndex: 0, pageSize: 10 }
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const handleEdit = (expense) => {
    setEditingId(expense.id);
    setEditForm(expense);
  };

  const handleSaveEdit = () => {
    updateExpense(editingId, editForm);
    setEditingId(null);
    setEditForm({});
  };

  const handleSearch = (e) => {
    const value = e.target.value || '';
    setGlobalFilter(value);
    setFilters({ ...filters, searchQuery: value });
  };

  const handleCategoryFilter = (e) => {
    const value = e.target.value;
    setFilters({ ...filters, category: value });
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#2c3e50', margin: 0, fontSize: '1.8rem' }}>История расходов</h2>
        <input
          type="text"
          placeholder="Поиск по названию..."
          onChange={handleSearch}
          defaultValue={filters.searchQuery}
          style={{
            padding: '10px 15px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            width: '300px'
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <select
          onChange={handleCategoryFilter}
          value={filters.category}
          style={{
            padding: '10px 15px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          <option value="">Все категории</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {editingId && (
        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '2px solid #3498db'
        }}>
          <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Редактирование расхода</h3>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input
              type="text"
              value={editForm.name || ''}
              onChange={(e) => setEditForm({...editForm, name: e.target.value})}
              placeholder="Название"
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
            <input
              type="number"
              value={editForm.amount || ''}
              onChange={(e) => setEditForm({...editForm, amount: parseFloat(e.target.value)})}
              placeholder="Сумма"
              step="0.01"
              style={{
                flex: 1,
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            />
            <select
              value={editForm.category || ''}
              onChange={(e) => setEditForm({...editForm, category: e.target.value})}
              style={{
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px'
              }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleSaveEdit}
              style={{
                padding: '10px 20px',
                background: '#2ecc71',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Сохранить
            </button>
            <button
              onClick={() => setEditingId(null)}
              style={{
                padding: '10px 20px',
                background: '#95a5a6',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Отмена
            </button>
          </div>
        </div>
      )}

      <table {...getTableProps()} style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()} style={{ borderBottom: '2px solid #eee' }}>
              {headerGroup.headers.map(column => (
                <th {...column.getHeaderProps(column.getSortByToggleProps())} style={{
                  padding: '15px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#2c3e50',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}>
                  {column.render('Header')}
                  <span>
                    {column.isSorted
                      ? column.isSortedDesc
                        ? ' 🔽'
                        : ' 🔼'
                      : ''}
                  </span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map(row => {
            prepareRow(row);
            return (
              <tr {...row.getRowProps()} style={{ borderBottom: '1px solid #eee', '&:hover': { background: '#f8f9fa' } }}>
                {row.cells.map(cell => (
                  <td {...cell.getCellProps()} style={{ padding: '15px' }}>
                    {cell.render('Cell')}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '20px',
        paddingTop: '20px',
        borderTop: '1px solid #eee'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
            style={{
              padding: '8px 16px',
              background: !canPreviousPage ? '#bdc3c7' : '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: canPreviousPage ? 'pointer' : 'not-allowed'
            }}
          >
            Назад
          </button>
          <span style={{ color: '#7f8c8d' }}>
            Страница{' '}
            <strong style={{ color: '#2c3e50' }}>
              {pageIndex + 1} из {pageOptions.length}
            </strong>
          </span>
          <button
            onClick={() => nextPage()}
            disabled={!canNextPage}
            style={{
              padding: '8px 16px',
              background: !canNextPage ? '#bdc3c7' : '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: canNextPage ? 'pointer' : 'not-allowed'
            }}
          >
            Вперед
          </button>
        </div>
        <div>
          <select
            value={pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
            style={{
              padding: '8px 12px',
              border: '2px solid #e0e0e0',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            {[5, 10, 20, 50].map(size => (
              <option key={size} value={size}>
                Показать {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTable;

import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    axios.get('http://localhost:5000/api/expenses')
      .then(response => {
        setExpenses(response.data);
      })
      .catch(error => {
        console.error('Error fetching expenses:', error);
      });
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Expense Tracker</h1>
      {expenses.map(expense => (
        <div key={expense._id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
          <h2>{expense.title}</h2>
          <p>Amount: ${expense.amount}</p>
          <p>Category: {expense.category}</p>
          </div>
      ))}
      </div>
  )
}

export default App

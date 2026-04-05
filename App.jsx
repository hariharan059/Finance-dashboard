import React, { useState, useMemo } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import StatCard from "./component/StatCard";


const INITIAL_TRANSACTIONS = [
  { id: 1, date: "2026-03-01", amount: 50000, type: "income", category: "Salary" },
  { id: 2, date: "2026-03-05", amount: 2000, type: "expense", category: "Food" },
  { id: 3, date: "2026-03-10", amount: 1500, type: "expense", category: "Utilities" },
];

const App = () => {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [filterType, setFilterType] = useState("all");
  const [userRole, setUserRole] = useState("viewer");

  
  const totals = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === "income") acc.income += curr.amount;
        else acc.expense += curr.amount;
        return acc;
      },
      { income: 0, expense: 0 }
    );
  }, [transactions]);

  const balance = totals.income - totals.expense;

  const filteredData = useMemo(() => {
    return filterType === "all" 
      ? transactions 
      : transactions.filter(t => t.type === filterType);
  }, [filterType, transactions]);

  
  const topCategory = useMemo(() => {
    const expenses = transactions.filter(t => t.type === "expense");
    const mapping = {};
    expenses.forEach(t => mapping[t.category] = (mapping[t.category] || 0) + t.amount);
    
    return Object.keys(mapping).reduce((a, b) => mapping[a] > mapping[b] ? a : b, "N/A");
  }, [transactions]);

  return (
    <div className="container py-5">
      <header className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">FinTrack.</h2>
        <div className="d-flex align-items-center">
          <span className="me-2 small text-muted">Mode:</span>
          <select 
            className="form-select form-select-sm" 
            value={userRole} 
            onChange={(e) => setUserRole(e.target.value)}
          >
            <option value="viewer">Viewer View</option>
            <option value="admin">Admin Access</option>
          </select>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="row mb-4">
        <StatCard title="Total Balance" amount={balance} colorClass="primary" />
        <StatCard title="Total Income" amount={totals.income} colorClass="success" />
        <StatCard title="Total Expenses" amount={totals.expense} colorClass="danger" />
      </div>

      <div className="row">
        {/* Left Col: Transactions */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">Recent Activity</h4>
              <div className="d-flex gap-2">
                <select 
                  className="form-select form-select-sm w-auto" 
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">All Types</option>
                  <option value="income">Income Only</option>
                  <option value="expense">Expenses Only</option>
                </select>
                {userRole === "admin" && (
                  <button className="btn btn-sm btn-primary">+ Add</button>
                )}
              </div>
            </div>

            <table className="table align-middle">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th className="text-end">Amount</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((t) => (
                  <tr key={t.id}>
                    <td className="text-muted">{t.date}</td>
                    <td className="fw-semibold">{t.category}</td>
                    <td>
                      <span className={`badge rounded-pill ${t.type === 'income' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                        {t.type}
                      </span>
                    </td>
                    <td className={`text-end fw-bold ${t.type === 'income' ? 'text-success' : 'text-dark'}`}>
                      {t.type === 'expense' ? '-' : '+'}₹{t.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col: Insights & Charts */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-4 mb-4">
            <h5 className="mb-3">Spending Trend</h5>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <LineChart data={[{n: 'W1', b: 20000}, {n: 'W2', b: 18000}, {n: 'W3', b: balance}]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="n" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Line type="monotone" dataKey="b" stroke="#0d6efd" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card shadow-sm border-0 p-4 bg-light">
            <h5 className="mb-2">Quick Insights</h5>
            <p className="small text-muted mb-1">Heavy Spending In:</p>
            <h4 className="text-danger fw-bold">{topCategory}</h4>
            <hr />
            <p className="small mb-0">You've spent <strong>₹{totals.expense}</strong> so far this month.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
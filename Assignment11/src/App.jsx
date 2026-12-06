
import { useEffect, useMemo, useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Legend
} from "recharts";
import "./App.css";

const categories = [
  "Food", "Shopping", "Transport", "Entertainment",
  "Bills", "Health", "Education", "Other"
];

const colors = [
  "#7c5cff", "#18b6a4", "#ff9f43", "#ed6b91",
  "#4388ed", "#9b75d7", "#e2b93b", "#8792a2"
];

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(amount);

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().slice(0, 10)
  });

  const [filter, setFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const monthlyExpenses = useMemo(
    () => expenses.filter(e => e.date.startsWith(selectedMonth)),
    [expenses, selectedMonth]
  );

  const total = monthlyExpenses.reduce(
    (sum, e) => sum + e.amount, 0
  );

  const average = monthlyExpenses.length
    ? total / monthlyExpenses.length
    : 0;

  const filteredExpenses = expenses
    .filter(e => filter === "All" || e.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  const categoryData = categories.map(category => ({
    name: category,
    value: monthlyExpenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
  })).filter(item => item.value > 0);

  const barData = categories.map(category => ({
    category,
    amount: monthlyExpenses
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
  }));

  const lineData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(selectedMonth + "-01T12:00:00");
    date.setMonth(date.getMonth() - (5 - index));
    const month = date.toISOString().slice(0, 7);

    return {
      month: date.toLocaleDateString("en-IN", { month: "short" }),
      amount: expenses
        .filter(e => e.date.startsWith(month))
        .reduce((sum, e) => sum + e.amount, 0)
    };
  });

  function handleSubmit(event) {
    event.preventDefault();

    const amount = Number(form.amount);

    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0 || !form.date) {
      alert("Please enter valid expense details.");
      return;
    }

    setExpenses(prev => [
      {
        id: crypto.randomUUID(),
        title: form.title.trim(),
        amount,
        category: form.category,
        date: form.date
      },
      ...prev
    ]);

    setForm({
      title: "",
      amount: "",
      category: "Food",
      date: new Date().toISOString().slice(0, 10)
    });
  }

  function deleteExpense(id) {
    if (window.confirm("Delete this expense?")) {
      setExpenses(prev => prev.filter(e => e.id !== id));
    }
  }

  function exportCSV() {
    const rows = [
      ["Title", "Amount", "Category", "Date"],
      ...filteredExpenses.map(e => [
        e.title, e.amount, e.category, e.date
      ])
    ];

    const csv = rows.map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">₹</span>
          <span>SpendWise</span>
        </div>

        <p className="side-label">MENU</p>
        <div className="nav-item active">▦ &nbsp; Dashboard</div>
        <div className="nav-item">◷ &nbsp; Transactions</div>
        <div className="nav-item">▤ &nbsp; Reports</div>

        <div className="sidebar-bottom">
          <div className="side-label">YOUR FINANCES</div>
          <div className="nav-item">◈ &nbsp; Expense Tracker</div>
          <p className="side-note">Take control of your money, one expense at a time.</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">PERSONAL FINANCE</p>
            <h1>Expense Dashboard</h1>
            <p className="subtitle">Track your spending. Make smarter decisions.</p>
          </div>
          <div className="month-picker">
            <label htmlFor="month">Monthly view</label>
            <input
              id="month"
              type="month"
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
            />
          </div>
        </header>

        <section className="summary-grid">
          <div className="summary-card purple">
            <div className="summary-heading">
              <span>Total Expenses</span><span>↗</span>
            </div>
            <h2>{money(total)}</h2>
            <p>This month's spending</p>
          </div>

          <div className="summary-card teal">
            <div className="summary-heading">
              <span>Transactions</span><span>▤</span>
            </div>
            <h2>{monthlyExpenses.length}</h2>
            <p>Expenses this month</p>
          </div>

          <div className="summary-card orange">
            <div className="summary-heading">
              <span>Average Expense</span><span>◷</span>
            </div>
            <h2>{money(average)}</h2>
            <p>Per transaction</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel add-panel">
            <div className="panel-heading">
              <div>
                <h3>Add New Expense</h3>
                <p>Enter your expense details below</p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Expense Name</label>
              <input
                type="text"
                placeholder="e.g. Grocery shopping"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />

              <label>Amount (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                required
              />

              <div className="form-row">
                <div>
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label>Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </div>
              </div>

              <button className="primary-button" type="submit">
                + Add Expense
              </button>
            </form>
          </div>

          <div className="panel chart-panel">
            <div className="panel-heading">
              <div>
                <h3>Spending by Category</h3>
                <p>Where your money goes this month</p>
              </div>
            </div>

            {categoryData.length ? (
              <>
                <div className="pie-wrap">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={62}
                        outerRadius={92}
                        paddingAngle={4}
                      >
                        {categoryData.map((entry, i) => (
                          <Cell key={entry.name} fill={colors[categories.indexOf(entry.name)]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={value => money(value)} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="legend">
                  {categoryData.map(item => (
                    <div className="legend-item" key={item.name}>
                      <span style={{ background: colors[categories.indexOf(item.name)] }} />
                      {item.name}
                      <strong>{money(item.value)}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : <div className="empty-chart">Add expenses to see your chart.</div>}
          </div>
        </section>

        <section className="panel analytics-panel">
          <div className="panel-heading">
            <div>
              <h3>Expense Analytics</h3>
              <p>Understand your spending patterns</p>
            </div>
          </div>

          <div className="analytics-grid">
            <div>
              <h4>Category Comparison</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="category" tick={{ fontSize: 10 }} />
                  <YAxis />
                  <Tooltip formatter={value => money(value)} />
                  <Bar dataKey="amount" fill="#8065e8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h4>Monthly Spending Trend</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={value => money(value)} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#18b6a4"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="panel transactions-panel">
          <div className="panel-heading transaction-heading">
            <div>
              <h3>Recent Transactions</h3>
              <p>Manage all your expenses</p>
            </div>
            <div className="transaction-actions">
              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="All">All Categories</option>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
              <button className="export-button" onClick={exportCSV}>
                ↓ Export CSV
              </button>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>EXPENSE</th>
                  <th>CATEGORY</th>
                  <th>DATE</th>
                  <th>AMOUNT</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.length ? filteredExpenses.map(e => (
                  <tr key={e.id}>
                    <td className="expense-title">{e.title}</td>
                    <td><span className="category-badge">{e.category}</span></td>
                    <td>{e.date}</td>
                    <td className="amount-cell">{money(e.amount)}</td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteExpense(e.id)}
                        aria-label={`Delete ${e.title}`}
                      >✕</button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="empty-row">
                      No expenses found. Add your first expense above!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>SpendWise © {new Date().getFullYear()} · Manage your money wisely.</footer>
      </main>
    </div>
  );
}

export default App;

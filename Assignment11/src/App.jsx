import { useState } from "react";
import {
  LayoutDashboard, Users, ShoppingBag, Wallet, ChartNoAxesCombined,
  Settings, HelpCircle, Search, Bell, ChevronDown, ArrowUpRight,
  ArrowDownRight, MoreHorizontal, Download, CalendarDays,
  CreditCard, Activity, Menu, X
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, BarChart, Bar
} from "recharts";

import "./App.css";

const revenueData = [
  { month: "Jan", revenue: 12000, expenses: 7000 },
  { month: "Feb", revenue: 18000, expenses: 9000 },
  { month: "Mar", revenue: 15000, expenses: 8500 },
  { month: "Apr", revenue: 24000, expenses: 11000 },
  { month: "May", revenue: 21000, expenses: 12500 },
  { month: "Jun", revenue: 30000, expenses: 15000 },
  { month: "Jul", revenue: 27000, expenses: 14000 },
  { month: "Aug", revenue: 35000, expenses: 18000 },
  { month: "Sep", revenue: 32000, expenses: 17000 },
  { month: "Oct", revenue: 41000, expenses: 21000 },
  { month: "Nov", revenue: 38000, expenses: 19000 },
  { month: "Dec", revenue: 48000, expenses: 23000 },
];

const trafficData = [
  { day: "Mon", visitors: 420 },
  { day: "Tue", visitors: 650 },
  { day: "Wed", visitors: 530 },
  { day: "Thu", visitors: 850 },
  { day: "Fri", visitors: 700 },
  { day: "Sat", visitors: 950 },
  { day: "Sun", visitors: 780 },
];

const initialTransactions = [
  { id: 1, name: "Olivia Martin", email: "olivia@example.com", product: "Premium Plan", date: "Dec 05, 2026", amount: "$249.00", status: "Completed", initials: "OM", color: "purple" },
  { id: 2, name: "Jackson Lee", email: "jackson@example.com", product: "Basic Plan", date: "Dec 04, 2026", amount: "$99.00", status: "Pending", initials: "JL", color: "blue" },
  { id: 3, name: "Isabella Chen", email: "isabella@example.com", product: "Enterprise Plan", date: "Dec 03, 2026", amount: "$499.00", status: "Completed", initials: "IC", color: "pink" },
  { id: 4, name: "William Kim", email: "william@example.com", product: "Premium Plan", date: "Dec 02, 2026", amount: "$249.00", status: "Cancelled", initials: "WK", color: "orange" },
  { id: 5, name: "Sophia Patel", email: "sophia@example.com", product: "Basic Plan", date: "Dec 01, 2026", amount: "$99.00", status: "Completed", initials: "SP", color: "green" },
];

const stats = [
  { title: "Total Revenue", value: "$48,294", change: "+12.8%", positive: true, icon: Wallet, note: "vs. last month" },
  { title: "Total Customers", value: "2,845", change: "+8.2%", positive: true, icon: Users, note: "vs. last month" },
  { title: "Total Orders", value: "1,294", change: "+4.5%", positive: true, icon: ShoppingBag, note: "vs. last month" },
  { title: "Total Expenses", value: "$12,490", change: "-2.4%", positive: false, icon: CreditCard, note: "vs. last month" },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [period, setPeriod] = useState("12 months");
  const [search, setSearch] = useState("");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredTransactions = transactions.filter((item) =>
    `${item.name} ${item.email} ${item.product} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleExport = () => {
    const headers = ["Name", "Email", "Product", "Date", "Amount", "Status"];
    const rows = transactions.map((item) => [
      item.name, item.email, item.product, item.date, item.amount, item.status
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "nexus-transactions.csv";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Analytics", icon: ChartNoAxesCombined },
    { label: "Customers", icon: Users },
    { label: "Products", icon: ShoppingBag },
    { label: "Transactions", icon: Wallet },
  ];

  return (
    <div className="dashboard">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="logo">
          <div className="logo-icon"><ChartNoAxesCombined size={23} /></div>
          <span>Nexus<span className="logo-light">.</span></span>
          <button className="mobile-close" onClick={() => setMenuOpen(false)}><X /></button>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">N</div>
          <div>
            <strong>Nexus Workspace</strong>
            <span>Free Plan</span>
          </div>
          <ChevronDown size={16} />
        </div>

        <p className="nav-heading">MENU</p>
        <nav className="side-nav">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={activePage === label ? "nav-link active" : "nav-link"}
              onClick={() => {
                setActivePage(label);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === "Transactions" && <span className="nav-count">5</span>}
            </button>
          ))}
        </nav>

        <p className="nav-heading tools-heading">PREFERENCES</p>
        <nav className="side-nav">
          <button className="nav-link" onClick={() => setActivePage("Settings")}>
            <Settings size={19} /><span>Settings</span>
          </button>
          <button className="nav-link" onClick={() => setActivePage("Help Center")}>
            <HelpCircle size={19} /><span>Help Center</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><ChartNoAxesCombined size={20} /></div>
            <strong>Upgrade your plan</strong>
            <p>Get more insights and unlock all features.</p>
            <button onClick={() => alert("Upgrade plans coming soon!")}>Explore Plans <ArrowUpRight size={14} /></button>
          </div>
          <div className="sidebar-user">
            <div className="user-avatar">RM</div>
            <div className="user-details">
              <strong>Admin User</strong>
              <span>admin@nexus.com</span>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu /></button>
            <div>
              <p className="breadcrumb">Pages / <strong>{activePage}</strong></p>
              <h1>{activePage}</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="top-search">
              <Search size={17} />
              <input
                placeholder="Search anything..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={19} /><span className="notification-dot" />
            </button>
            <div className="top-user">
              <div className="user-avatar">RM</div>
              <div><strong>Admin</strong><span>Administrator</span></div>
              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        <div className="page-body">
          <section className="welcome-row">
            <div>
              <h2>Welcome back, Admin <span>👋</span></h2>
              <p>Here's what's happening with your store today.</p>
            </div>
            <div className="welcome-actions">
              <button className="date-button"><CalendarDays size={16} /> Dec 05, 2026 <ChevronDown size={15} /></button>
              <button className="export-button" onClick={handleExport}><Download size={16} /> Export Report</button>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map(({ title, value, change, positive, icon: Icon, note }) => (
              <article className="stat-card" key={title}>
                <div className="stat-top">
                  <span>{title}</span>
                  <div className="stat-icon"><Icon size={19} /></div>
                </div>
                <h3>{value}</h3>
                <div className="stat-bottom">
                  <span className={positive ? "change positive" : "change negative"}>
                    {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                    {change}
                  </span>
                  <span>{note}</span>
                </div>
              </article>
            ))}
          </section>

          <section className="charts-grid">
            <article className="panel revenue-panel">
              <div className="panel-heading">
                <div><h3>Revenue Overview</h3><p>Track your business performance</p></div>
                <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                  <option>12 months</option>
                  <option>6 months</option>
                  <option>30 days</option>
                </select>
              </div>
              <div className="chart-legend">
                <span><i className="legend-revenue" /> Revenue</span>
                <span><i className="legend-expenses" /> Expenses</span>
              </div>
              <div className="revenue-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={period === "6 months" ? revenueData.slice(6) : period === "30 days" ? revenueData.slice(-1) : revenueData}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7558ef" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#7558ef" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#292a3c" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="month" stroke="#85869c" tickLine={false} axisLine={false} />
                    <YAxis stroke="#85869c" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                    <Tooltip contentStyle={{ background: "#202135", border: "1px solid #383951", borderRadius: 10, color: "#fff" }} />
                    <Area type="monotone" dataKey="revenue" stroke="#927aff" strokeWidth={3} fill="url(#revenueFill)" />
                    <Area type="monotone" dataKey="expenses" stroke="#36c9b0" strokeWidth={2} fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel traffic-panel">
              <div className="panel-heading">
                <div><h3>Weekly Traffic</h3><p>Visitors this week</p></div>
                <button className="more-button"><MoreHorizontal /></button>
              </div>
              <div className="traffic-total"><strong>4,880</strong><span className="change positive"><ArrowUpRight size={15} /> 15.3%</span></div>
              <div className="traffic-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trafficData}>
                    <CartesianGrid stroke="#292a3c" strokeDasharray="4 4" vertical={false} />
                    <XAxis dataKey="day" stroke="#85869c" tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "#ffffff0b" }} contentStyle={{ background: "#202135", border: "1px solid #383951", borderRadius: 10 }} />
                    <Bar dataKey="visitors" fill="#7558ef" radius={[6, 6, 0, 0]} barSize={22} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="traffic-footer"><Activity size={15} /> Traffic is up compared to last week</p>
            </article>
          </section>

          <section className="panel transactions-panel">
            <div className="panel-heading">
              <div><h3>Recent Transactions</h3><p>Monitor your latest customer transactions</p></div>
              <button className="view-all" onClick={() => setActivePage("Transactions")}>View all <ArrowUpRight size={15} /></button>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>CUSTOMER</th>
                    <th>PRODUCT</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th>STATUS</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="customer-cell">
                          <div className={`customer-avatar ${item.color}`}>{item.initials}</div>
                          <div><strong>{item.name}</strong><span>{item.email}</span></div>
                        </div>
                      </td>
                      <td>{item.product}</td>
                      <td>{item.date}</td>
                      <td className="amount">{item.amount}</td>
                      <td><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></td>
                      <td><button className="row-more" aria-label="More options"><MoreHorizontal size={19} /></button></td>
                    </tr>
                  ))}
                  {filteredTransactions.length === 0 && (
                    <tr><td colSpan="6" className="no-results">No matching transactions found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">Showing {filteredTransactions.length} of {transactions.length} transactions</div>
          </section>

          <footer className="page-footer">
            <span>© 2026 Nexus Analytics. All rights reserved.</span>
            <span>Made with care <span className="footer-heart">♥</span></span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
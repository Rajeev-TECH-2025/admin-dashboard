
import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import {
  IndianRupee,
  ShoppingCart,
  Users,
  TrendingUp,
} from "lucide-react";

const analyticsData = {
  year: [
    { month: "Jan", revenue: 42000, orders: 120, customers: 85, visitors: 2800 },
    { month: "Feb", revenue: 52000, orders: 145, customers: 102, visitors: 3100 },
    { month: "Mar", revenue: 48000, orders: 135, customers: 95, visitors: 3000 },
    { month: "Apr", revenue: 65000, orders: 180, customers: 130, visitors: 3600 },
    { month: "May", revenue: 72000, orders: 195, customers: 145, visitors: 3900 },
    { month: "Jun", revenue: 68000, orders: 175, customers: 125, visitors: 3700 },
    { month: "Jul", revenue: 85000, orders: 220, customers: 165, visitors: 4300 },
    { month: "Aug", revenue: 92000, orders: 245, customers: 180, visitors: 4600 },
    { month: "Sep", revenue: 78000, orders: 210, customers: 155, visitors: 4200 },
    { month: "Oct", revenue: 105000, orders: 280, customers: 210, visitors: 5100 },
    { month: "Nov", revenue: 115000, orders: 310, customers: 235, visitors: 5500 },
    { month: "Dec", revenue: 128000, orders: 340, customers: 260, visitors: 5900 },
  ],

  month: [
    { month: "Week 1", revenue: 18000, orders: 45, customers: 34, visitors: 950 },
    { month: "Week 2", revenue: 22500, orders: 58, customers: 43, visitors: 1100 },
    { month: "Week 3", revenue: 19500, orders: 51, customers: 38, visitors: 1050 },
    { month: "Week 4", revenue: 28000, orders: 72, customers: 55, visitors: 1350 },
  ],

  week: [
    { month: "Mon", revenue: 3200, orders: 9, customers: 7, visitors: 180 },
    { month: "Tue", revenue: 4500, orders: 12, customers: 9, visitors: 220 },
    { month: "Wed", revenue: 3800, orders: 10, customers: 8, visitors: 200 },
    { month: "Thu", revenue: 5200, orders: 14, customers: 11, visitors: 260 },
    { month: "Fri", revenue: 6100, orders: 16, customers: 12, visitors: 290 },
    { month: "Sat", revenue: 7800, orders: 21, customers: 16, visitors: 350 },
    { month: "Sun", revenue: 5500, orders: 15, customers: 11, visitors: 250 },
  ],
};

const categoryData = [
  { name: "Electronics", value: 38 },
  { name: "Fashion", value: 25 },
  { name: "Accessories", value: 20 },
  { name: "Home", value: 17 },
];

const COLORS = ["#6366f1", "#06b6d4", "#f59e0b", "#10b981"];

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

function Analytics() {
  const [period, setPeriod] = useState("year");

  const chartData = analyticsData[period];

  const totalRevenue = chartData.reduce(
    (sum, item) => sum + item.revenue,
    0
  );

  const totalOrders = chartData.reduce(
    (sum, item) => sum + item.orders,
    0
  );

  const totalCustomers = chartData.reduce(
    (sum, item) => sum + item.customers,
    0
  );

  const totalVisitors = chartData.reduce(
    (sum, item) => sum + item.visitors,
    0
  );

  const conversionRate = totalVisitors
    ? ((totalOrders / totalVisitors) * 100).toFixed(2)
    : "0.00";

  const periodLabel = {
    year: "This Year",
    month: "This Month",
    week: "This Week",
  };

  return (
    <div className="analytics-page">
      <div className="analytics-heading">
        <div>
          <h1>Analytics Overview</h1>
          <p>Track your business performance and sales insights.</p>
        </div>

        <select
          className="analytics-filter"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      <div className="analytics-stats">
        <div className="analytics-stat-card">
          <div className="analytics-stat-icon purple">
            <IndianRupee size={22} />
          </div>
          <div>
            <p>Total Revenue</p>
            <h2>{formatCurrency(totalRevenue)}</h2>
            <span className="positive">{periodLabel[period]}</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon blue">
            <ShoppingCart size={22} />
          </div>
          <div>
            <p>Total Orders</p>
            <h2>{totalOrders.toLocaleString("en-IN")}</h2>
            <span className="positive">{periodLabel[period]}</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon orange">
            <Users size={22} />
          </div>
          <div>
            <p>Total Customers</p>
            <h2>{totalCustomers.toLocaleString("en-IN")}</h2>
            <span className="positive">{periodLabel[period]}</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-icon green">
            <TrendingUp size={22} />
          </div>
          <div>
            <p>Conversion Rate</p>
            <h2>{conversionRate}%</h2>
            <span className="positive">{periodLabel[period]}</span>
          </div>
        </div>
      </div>

      <div className="analytics-charts">
        <section className="analytics-card revenue-card">
          <div className="analytics-card-heading">
            <div>
              <h3>Revenue Overview</h3>
              <p>{periodLabel[period]} revenue performance</p>
            </div>
            <span className="chart-label">{periodLabel[period]}</span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `₹${value / 1000}k`} />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="analytics-card category-card">
          <div className="analytics-card-heading">
            <div>
              <h3>Sales by Category</h3>
              <p>Category-wise sales distribution</p>
            </div>
          </div>

          <div className="chart-container pie-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => `${value}%`} />
                <Legend verticalAlign="bottom" height={45} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="analytics-card orders-chart-card">
          <div className="analytics-card-heading">
            <div>
              <h3>Monthly Orders</h3>
              <p>{periodLabel[period]} order performance</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="orders"
                  name="Orders"
                  fill="#06b6d4"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Analytics;

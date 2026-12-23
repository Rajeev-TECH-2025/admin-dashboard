
import { useAppData } from "../context/AppContext";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";

function Dashboard() {
  const { products, customers, orders } = useAppData();

  // Convert amounts into numbers for calculations.
  const getAmount = (amount) => {
    return Number(String(amount ?? 0).replace(/[^\d.-]/g, "")) || 0;
  };

  // Exclude cancelled orders from revenue.
  const completedRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + getAmount(order.amount), 0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Build KPI cards from shared application data.
  const stats = [
    {
      id: 1,
      title: "Total Revenue",
      value: formatCurrency(completedRevenue),
      change: "Live data",
      icon: "IndianRupee"
    },
    {
      id: 2,
      title: "Total Orders",
      value: orders.length.toLocaleString("en-IN"),
      change: "Live data",
      icon: "ShoppingBag"
    },
    {
      id: 3,
      title: "Total Customers",
      value: customers.length.toLocaleString("en-IN"),
      change: "Live data",
      icon: "Users"
    },
    {
      id: 4,
      title: "Total Products",
      value: products.length.toLocaleString("en-IN"),
      change: "Live data",
      icon: "Package"
    }
  ];

  // Show the latest orders.
  const recentTransactions = [...orders].slice(-5).reverse();

  return (
    <div className="dashboard-content">
      <section className="stats-grid">
        {stats.map((item) => (
          <StatCard key={item.id} {...item} />
        ))}
      </section>

      <section className="chart-section">
        <RevenueChart />
      </section>

      <section className="table-card">
        <div className="section-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Latest customer orders</p>
          </div>

          <button className="view-button">View All</button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentTransactions.length > 0 ? (
                recentTransactions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.customer}</td>
                    <td>{item.date}</td>
                    <td>{formatCurrency(getAmount(item.amount))}</td>
                    <td>
                      <span
                        className={`status ${
                          item.status === "Delivered"
                            ? "completed"
                            : item.status.toLowerCase()
                        }`}
                      >
                        {item.status === "Delivered"
                          ? "Completed"
                          : item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: 24 }}>
                    No transactions available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;

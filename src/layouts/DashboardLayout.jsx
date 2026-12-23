
import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Orders from "../pages/Orders";
import Products from "../pages/Products";
import Analytics from "../pages/Analytics";
import Customers from "../pages/Customers";
import Settings from "../pages/Settings";

function DashboardLayout() {
  const [activePage, setActivePage] = useState("Dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;

      case "Users":
        return <Users />;

      case "Orders":
        return <Orders />;

      case "Products":
        return <Products />;

      case "Analytics":
        return <Analytics />;

      case "Customers":
        return <Customers />;

      case "Settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Navbar />

        {renderPage()}
      </main>
    </div>
  );
}

export default DashboardLayout;

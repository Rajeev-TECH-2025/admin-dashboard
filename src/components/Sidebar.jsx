
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Package,
  ChartNoAxesCombined,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Users", icon: Users },
  { name: "Orders", icon: ShoppingBag },
  { name: "Products", icon: Package },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Customers", icon: Users },
  { name: "Settings", icon: Settings }
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">
        AdminLogo<span>.</span>
      </h2>

      <p className="menu-label">Main Menu</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.name);
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        {/* <a
          href="#"
          className="menu-item"
          onClick={(e) => e.preventDefault()}
        >
          <Settings size={19} />
          <span>Setting</span>
        </a> */}

        <a
          href="#"
          className="menu-item"
          onClick={(e) => e.preventDefault()}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;

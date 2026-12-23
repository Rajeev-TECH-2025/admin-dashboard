
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const AppContext = createContext(null);

// Load saved data or use the initial demo data.
function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      return parsed;
    }
  } catch (error) {
    console.error(`Unable to load ${key}:`, error);
  }

  return fallback;
}

const initialProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    stock: 35,
    status: "Active",
    image: "https://placehold.co/80x80?text=Headphones"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 3999,
    stock: 12,
    status: "Active",
    image: "https://placehold.co/80x80?text=Watch"
  },
  {
    id: 3,
    name: "Office Backpack",
    category: "Accessories",
    price: 1499,
    stock: 0,
    status: "Inactive",
    image: "https://placehold.co/80x80?text=Bag"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1999,
    stock: 8,
    status: "Active",
    image: "https://placehold.co/80x80?text=Speaker"
  },
  {
    id: 5,
    name: "Running Shoes",
    category: "Fashion",
    price: 2999,
    stock: 22,
    status: "Active",
    image: "https://placehold.co/80x80?text=Shoes"
  },
  {
    id: 6,
    name: "Travel Mug",
    category: "Home",
    price: 799,
    stock: 4,
    status: "Active",
    image: "https://placehold.co/80x80?text=Mug"
  }
];

const initialCustomers = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "9876543210",
    city: "Delhi",
    status: "Active"
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    city: "Mumbai",
    status: "Active"
  },
  {
    id: 3,
    name: "Rahul Gupta",
    email: "rahul@gmail.com",
    phone: "9876543212",
    city: "Noida",
    status: "Inactive"
  },
  {
    id: 4,
    name: "Sneha Singh",
    email: "sneha@gmail.com",
    phone: "9876543213",
    city: "Bangalore",
    status: "Active"
  },
  {
    id: 5,
    name: "Vikram Mehta",
    email: "vikram@gmail.com",
    phone: "9876543214",
    city: "Pune",
    status: "Inactive"
  },
  {
    id: 6,
    name: "Ananya Das",
    email: "ananya@gmail.com",
    phone: "9876543215",
    city: "Kolkata",
    status: "Active"
  }
];

const initialOrders = [
  {
    id: "ORD-1001",
    customer: "Amit Sharma",
    email: "amit@example.com",
    date: "18 Dec 2026",
    amount: 4500,
    payment: "Paid",
    status: "Delivered",
    items: ["Wireless Headphones", "USB-C Cable"]
  },
  {
    id: "ORD-1002",
    customer: "Priya Singh",
    email: "priya@example.com",
    date: "18 Dec 2026",
    amount: 2800,
    payment: "Pending",
    status: "Pending",
    items: ["Smart Watch"]
  },
  {
    id: "ORD-1003",
    customer: "Rahul Verma",
    email: "rahul@example.com",
    date: "17 Dec 2026",
    amount: 6200,
    payment: "Paid",
    status: "Processing",
    items: ["Bluetooth Speaker", "Power Bank"]
  },
  {
    id: "ORD-1004",
    customer: "Neha Gupta",
    email: "neha@example.com",
    date: "17 Dec 2026",
    amount: 1900,
    payment: "Paid",
    status: "Cancelled",
    items: ["Keyboard"]
  },
  {
    id: "ORD-1005",
    customer: "Rajeev Sinha",
    email: "rajeev@example.com",
    date: "16 Dec 2026",
    amount: 3500,
    payment: "Paid",
    status: "Shipped",
    items: ["Monitor Stand", "Mouse"]
  },
  {
    id: "ORD-1006",
    customer: "Anjali Mehta",
    email: "anjali@example.com",
    date: "15 Dec 2026",
    amount: 7200,
    payment: "Paid",
    status: "Delivered",
    items: ["Laptop Bag", "Keyboard"]
  },
  {
    id: "ORD-1007",
    customer: "Vikram Das",
    email: "vikram@example.com",
    date: "14 Dec 2026",
    amount: 1500,
    payment: "Pending",
    status: "Pending",
    items: ["Mouse"]
  }
];

const initialSettings = {
  name: "Admin User",
  email: "admin@example.com",
  phone: "9876543210",
  language: "English",
  currency: "INR",
  timezone: "Asia/Kolkata",
  theme: "light",
  emailNotifications: true,
  orderNotifications: true,
  marketingNotifications: false
};

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() =>
    loadData("adminpro_products", initialProducts)
  );

  const [customers, setCustomers] = useState(() =>
    loadData("adminpro_customers", initialCustomers)
  );

  const [orders, setOrders] = useState(() =>
    loadData("adminpro_orders", initialOrders)
  );

  const [settings, setSettings] = useState(() => ({
    ...initialSettings,
    ...loadData("adminpro_settings", {})
  }));

  // Persist all shared data.
  useEffect(() => {
    localStorage.setItem("adminpro_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("adminpro_customers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("adminpro_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("adminpro_settings", JSON.stringify(settings));
    document.documentElement.dataset.theme = settings.theme;
  }, [settings]);

  const value = {
    products,
    setProducts,
    customers,
    setCustomers,
    orders,
    setOrders,
    settings,
    setSettings
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppProvider");
  }

  return context;
}

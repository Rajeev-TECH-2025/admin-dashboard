
import { useEffect, useMemo, useState } from "react";
import {
  Search, Plus, Pencil, Trash2, Eye, X,
  Users, ShoppingBag, UserCheck, UserX
} from "lucide-react";

const initialCustomers = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "9876543210",
    city: "Delhi",
    status: "Active",
    orders: [
      { id: "ORD-1001", date: "2026-12-10", amount: 2499, status: "Delivered" },
      { id: "ORD-1002", date: "2026-12-15", amount: 1499, status: "Shipped" }
    ]
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    city: "Mumbai",
    status: "Active",
    orders: [
      { id: "ORD-1003", date: "2026-12-12", amount: 3499, status: "Delivered" }
    ]
  },
  {
    id: 3,
    name: "Rahul Gupta",
    email: "rahul@gmail.com",
    phone: "9876543212",
    city: "Noida",
    status: "Inactive",
    orders: []
  },
  {
    id: 4,
    name: "Sneha Singh",
    email: "sneha@gmail.com",
    phone: "9876543213",
    city: "Bangalore",
    status: "Active",
    orders: [
      { id: "ORD-1004", date: "2026-12-16", amount: 1999, status: "Processing" }
    ]
  },
  {
    id: 5,
    name: "Vikram Mehta",
    email: "vikram@gmail.com",
    phone: "9876543214",
    city: "Pune",
    status: "Inactive",
    orders: []
  },
  {
    id: 6,
    name: "Ananya Das",
    email: "ananya@gmail.com",
    phone: "9876543215",
    city: "Kolkata",
    status: "Active",
    orders: [
      { id: "ORD-1005", date: "2026-12-18", amount: 5999, status: "Delivered" }
    ]
  }
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  status: "Active"
};

function Customers() {
  
const [customers, setCustomers] = useState(() => {
  try {
    const saved = localStorage.getItem("adminpro_customers");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed.map((customer) => ({
          ...customer,
          orders: Array.isArray(customer.orders)
            ? customer.orders
            : []
        }));
      }
    }

    return initialCustomers;
  } catch (error) {
    console.error("Error loading customers:", error);
    return initialCustomers;
  }
});


  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    localStorage.setItem(
      "adminpro_customers",
      JSON.stringify(customers)
    );
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / pageSize)
  );

  const currentCustomers = filteredCustomers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const activeCount = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCount = customers.length - activeCount;

  const totalOrders = customers.reduce(
     (total, customer) => total + (customer.orders?.length ?? 0),
    0
  );

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 3000);
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (customer) => {
    setEditingId(customer.id);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      city: customer.city,
      status: customer.status
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    const duplicate = customers.some(
      (customer) =>
        customer.email.toLowerCase() === email &&
        customer.id !== editingId
    );

    if (duplicate) {
      showMessage("This email address already exists.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      showMessage("Enter a valid 10-digit phone number.");
      return;
    }

    if (editingId) {
      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === editingId
            ? { ...customer, ...form, email }
            : customer
        )
      );
      showMessage("Customer updated successfully.");
    } else {
      const newCustomer = {
        id: Date.now(),
        ...form,
        email,
        orders: []
      };

      setCustomers((previous) => [newCustomer, ...previous]);
      setPage(1);
      showMessage("Customer added successfully.");
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteCustomer = (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    setCustomers((previous) =>
      previous.filter((customer) => customer.id !== id)
    );

    setSelectedCustomer(null);
    setPage(1);
    showMessage("Customer deleted successfully.");
  };

  const handleFilterChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  return (
    <div className="customers-page">

      <div className="customers-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage your customer database and relationships.</p>
        </div>

        <button className="add-customer-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {message && (
        <div className="customer-alert">{message}</div>
      )}

      <div className="customers-stats">
        <div className="customer-stat-card">
          <div className="customer-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <span>Total Customers</span>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <span>Active Customers</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon orange">
            <UserX size={22} />
          </div>
          <div>
            <span>Inactive Customers</span>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        <div className="customer-stat-card">
          <div className="customer-stat-icon blue">
            <ShoppingBag size={22} />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{totalOrders}</h2>
          </div>
        </div>
      </div>

      <div className="customers-card">

        <div className="customers-toolbar">
          <div className="customer-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => handleFilterChange(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="customers-table-wrap">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Orders</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-avatar">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{customer.name}</strong>
                        <span>{customer.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{customer.phone}</td>
                  <td>{customer.city}</td>
                  <td>{(customer.orders ?? []).length}</td>

                  <td>
                    <span
                      className={`customer-status ${
                        customer.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <div className="customer-actions">
                      <button
                        title="View customer"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit customer"
                        onClick={() => openEditForm(customer)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        title="Delete customer"
                        className="delete-action"
                        onClick={() => deleteCustomer(customer.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {currentCustomers.length === 0 && (
                <tr>
                  <td colSpan="6" className="customers-empty">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="customers-pagination">
          <span>
            Showing {filteredCustomers.length === 0 ? 0 : (page - 1) * pageSize + 1}
            {" - "}
            {Math.min(page * pageSize, filteredCustomers.length)}
            {" of "}
            {filteredCustomers.length} customers
          </span>

          <div>
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={page === index + 1 ? "active" : ""}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="customer-modal-overlay">
          <div className="customer-modal">
            <div className="customer-modal-heading">
              <h2>{editingId ? "Edit Customer" : "Add New Customer"}</h2>
              <button onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter customer name"
              />

              <label>Email Address</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="Enter email address"
              />

              <label>Phone Number</label>
              <input
                required
                maxLength="10"
                value={form.phone}
                onChange={(e) =>
                  setForm({
                    ...form,
                    phone: e.target.value.replace(/\D/g, "")
                  })
                }
                placeholder="10-digit mobile number"
              />

              <label>City</label>
              <input
                required
                value={form.city}
                onChange={(e) =>
                  setForm({ ...form, city: e.target.value })
                }
                placeholder="Enter city"
              />

              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="customer-form-actions">
                <button
                  type="button"
                  className="cancel-customer-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-customer-btn">
                  {editingId ? "Update Customer" : "Save Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedCustomer && (
        <div className="customer-modal-overlay">
          <div className="customer-modal customer-details-modal">
            <div className="customer-modal-heading">
              <h2>Customer Details</h2>
              <button onClick={() => setSelectedCustomer(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="customer-profile">
              <div className="customer-profile-avatar">
                {selectedCustomer.name.charAt(0).toUpperCase()}
              </div>
              <h3>{selectedCustomer.name}</h3>
              <span>{selectedCustomer.email}</span>
              <span className={`customer-status ${
                selectedCustomer.status === "Active"
                  ? "status-active"
                  : "status-inactive"
              }`}>
                {selectedCustomer.status}
              </span>
            </div>

            <div className="customer-detail-info">
              <p><strong>Phone:</strong> {selectedCustomer.phone}</p>
              <p><strong>City:</strong> {selectedCustomer.city}</p>
              <p>
  <strong>Total Orders:</strong>
  {(selectedCustomer.orders ?? []).length}
</p>
            </div>

            <h3 className="customer-history-title">Order History</h3>

            {(selectedCustomer.orders ?? []).length > 0 ? (
              <div className="customer-history">
                {(selectedCustomer.orders ?? []).map((order) => (
                  <div className="customer-history-item" key={order.id}>
                    <div>
                      <strong>{order.id}</strong>
                      <span>{order.date}</span>
                    </div>
                    <div>
                      <strong>{formatCurrency(order.amount)}</strong>
                      <span>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="customers-empty">No order history available.</p>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default Customers;

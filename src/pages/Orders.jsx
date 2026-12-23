
import { useMemo, useState } from "react";
import { Eye } from "lucide-react";

const initialOrders = [
  {
    id: "ORD-1001",
    customer: "Amit Sharma",
    email: "amit@example.com",
    date: "18 Dec 2026",
    amount: 4500,
    payment: "Paid",
    status: "Delivered",
    items: ["Wireless Headphones", "USB-C Cable"],
  },
  {
    id: "ORD-1002",
    customer: "Priya Singh",
    email: "priya@example.com",
    date: "18 Dec 2026",
    amount: 2800,
    payment: "Pending",
    status: "Pending",
    items: ["Smart Watch"],
  },
  {
    id: "ORD-1003",
    customer: "Rahul Verma",
    email: "rahul@example.com",
    date: "17 Dec 2026",
    amount: 6200,
    payment: "Paid",
    status: "Processing",
    items: ["Bluetooth Speaker", "Power Bank"],
  },
  {
    id: "ORD-1004",
    customer: "Neha Gupta",
    email: "neha@example.com",
    date: "17 Dec 2026",
    amount: 1900,
    payment: "Paid",
    status: "Cancelled",
    items: ["Keyboard"],
  },
  {
    id: "ORD-1005",
    customer: "Rajeev Sinha",
    email: "rajeev@example.com",
    date: "16 Dec 2026",
    amount: 3500,
    payment: "Paid",
    status: "Shipped",
    items: ["Monitor Stand", "Mouse"],
  },
  {
    id: "ORD-1006",
    customer: "Anjali Mehta",
    email: "anjali@example.com",
    date: "15 Dec 2026",
    amount: 7200,
    payment: "Paid",
    status: "Delivered",
    items: ["Laptop Bag", "Keyboard"],
  },
  {
    id: "ORD-1007",
    customer: "Vikram Das",
    email: "vikram@example.com",
    date: "14 Dec 2026",
    amount: 1500,
    payment: "Pending",
    status: "Pending",
    items: ["Mouse"],
  },
];

const statusOptions = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function Orders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const ordersPerPage = 5;

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        order.id.toLowerCase().includes(searchText) ||
        order.customer.toLowerCase().includes(searchText) ||
        order.email.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * ordersPerPage,
    currentPage * ordersPerPage
  );

  const updateStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div className="page-content orders-page">
      <div className="page-heading">
        <div>
          <h2>Orders Management</h2>
          <p>Manage customer orders and track their status.</p>
        </div>
      </div>

      <div className="orders-summary">
        <div className="order-summary-card">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="order-summary-card">
          <span>Pending</span>
          <strong>
            {orders.filter((order) => order.status === "Pending").length}
          </strong>
        </div>
        <div className="order-summary-card">
          <span>Processing</span>
          <strong>
            {orders.filter((order) => order.status === "Processing").length}
          </strong>
        </div>
        <div className="order-summary-card">
          <span>Delivered</span>
          <strong>
            {orders.filter((order) => order.status === "Delivered").length}
          </strong>
        </div>
      </div>

      <section className="table-card orders-table-card">
        <div className="section-heading">
          <div>
            <h3>All Orders</h3>
            <p>
              Showing {filteredOrders.length === 0 ? 0 : (currentPage - 1) * ordersPerPage + 1}
              {" - "}
              {Math.min(currentPage * ordersPerPage, filteredOrders.length)}
              {" of "}{filteredOrders.length} orders
            </p>
          </div>
        </div>

        <div className="orders-toolbar">
          <input
            type="search"
            placeholder="Search order ID, customer or email..."
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => handleFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <tr key={order.id}>
                    <td><strong>#{order.id}</strong></td>
                    <td>
                      <strong>{order.customer}</strong>
                      <small className="order-email">{order.email}</small>
                    </td>
                    <td>{order.date}</td>
                    <td>{formatCurrency(order.amount)}</td>
                    <td>
                      <span className={`payment-badge ${order.payment.toLowerCase()}`}>
                        {order.payment}
                      </span>
                    </td>
                    <td>
                      <select
                        className={`order-status-select ${order.status.toLowerCase()}`}
                        value={order.status}
                        onChange={(event) =>
                          updateStatus(order.id, event.target.value)
                        }
                        aria-label={`Update status for ${order.id}`}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className="view-order-button"
                        onClick={() => setSelectedOrder(order)}
                        aria-label={`View ${order.id}`}
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-orders">
                    No orders found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>

      {selectedOrder && (
        <div
          className="order-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="order-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="order-modal-heading">
              <div>
                <h3 id="order-modal-title">Order Details</h3>
                <p>#{selectedOrder.id}</p>
              </div>
              <button
                className="modal-close"
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
              >
                ×
              </button>
            </div>

            <div className="order-detail-row">
              <span>Customer</span>
              <strong>{selectedOrder.customer}</strong>
            </div>
            <div className="order-detail-row">
              <span>Email</span>
              <strong>{selectedOrder.email}</strong>
            </div>
            <div className="order-detail-row">
              <span>Order Date</span>
              <strong>{selectedOrder.date}</strong>
            </div>
            <div className="order-detail-row">
              <span>Payment</span>
              <strong>{selectedOrder.payment}</strong>
            </div>
            <div className="order-detail-row">
              <span>Status</span>
              <strong>{selectedOrder.status}</strong>
            </div>

            <h4>Items</h4>
            <ul className="order-items-list">
              {selectedOrder.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="order-total">
              <span>Total Amount</span>
              <strong>{formatCurrency(selectedOrder.amount)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;

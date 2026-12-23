
import { useEffect, useState } from "react";

const initialUsers = [
  { id: 1, name: "Amit Sharma", email: "amit@example.com", role: "Admin" },
  { id: 2, name: "Priya Singh", email: "priya@example.com", role: "Editor" },
  { id: 3, name: "Rahul Verma", email: "rahul@example.com", role: "Customer" },
  { id: 4, name: "Neha Gupta", email: "neha@example.com", role: "Customer" },
];

const emptyForm = {
  name: "",
  email: "",
  role: "Customer",
};

const PAGE_SIZE = 5;

const getSavedUsers = () => {
  try {
    const savedUsers = localStorage.getItem("adminpro_users");

    if (savedUsers !== null) {
      const parsedUsers = JSON.parse(savedUsers);
      return Array.isArray(parsedUsers) ? parsedUsers : initialUsers;
    }

    return initialUsers;
  } catch (error) {
    console.error("Error loading users:", error);
    return initialUsers;
  }
};

function Users() {
  const [users, setUsers] = useState(getSavedUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [currentPage, setCurrentPage] = useState(1);

  // Search and role filtering
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);
  const safePage = Math.max(1, Math.min(currentPage, totalPages || 1));

  const startIndex = (safePage - 1) * PAGE_SIZE;

  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  // Reset pagination when searching or filtering
  useEffect(() => {
    setCurrentPage(1);
  }, [search, roleFilter]);

  // Keep page valid after deleting users
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Save users to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("adminpro_users", JSON.stringify(users));
    } catch (error) {
      console.error("Error saving users:", error);
      showNotification("Unable to save users to browser storage.", "error");
    }
  }, [users]);

  // Notifications
  const showNotification = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Close and reset form
  const closeForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  // Add or update user
  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim().toLowerCase();

    if (!cleanName || !cleanEmail) {
      showNotification("Please enter name and email.", "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      showNotification("Please enter a valid email address.", "error");
      return;
    }

    // Prevent duplicate email addresses
    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === cleanEmail &&
        user.id !== editingId
    );

    if (emailExists) {
      showNotification("This email address already exists.", "error");
      return;
    }

    const updatedForm = {
      name: cleanName,
      email: cleanEmail,
      role: form.role,
    };

    if (editingId !== null) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingId
            ? { ...user, ...updatedForm }
            : user
        )
      );

      showNotification("User updated successfully!");
    } else {
      const newUser = {
        id: Date.now(),
        ...updatedForm,
      };

      setUsers((previous) => [...previous, newUser]);

      showNotification("New user added successfully!");
    }

    closeForm();
  };

  // Edit user
  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
    });

    setEditingId(user.id);
    setShowForm(true);
    setMessage("");
  };

  // Delete user with confirmation
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user? This action cannot be undone."
    );

    if (!confirmed) return;

    setUsers((previous) =>
      previous.filter((user) => user.id !== id)
    );

    showNotification("User deleted successfully!");
  };

  return (
    <div className="page-content users-page">

      {/* Page Heading */}
      <div className="users-heading">
        <div>
          <h2>Users Management</h2>
          <p>Manage your users and their permissions.</p>
        </div>

        <button
          className="add-user-btn"
          onClick={() => {
            closeForm();
            setShowForm(true);
            setMessage("");
          }}
        >
          + Add New User
        </button>
      </div>

      {/* Notifications */}
      {message && (
        <div
          className={`alert-message ${messageType}`}
          role={messageType === "error" ? "alert" : "status"}
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form className="user-form" onSubmit={handleSubmit}>
          <h3>
            {editingId !== null ? "Edit User" : "Add New User"}
          </h3>

          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Customer">Customer</option>
          </select>

          <div className="user-form-actions">
            <button type="submit" className="add-user-btn">
              {editingId !== null ? "Update User" : "Save User"}
            </button>

            <button
              type="button"
              className="cancel-user-btn"
              onClick={closeForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Users Table */}
      <div className="users-card">

        {/* Search and Filter */}
        <div className="users-toolbar">
          <input
            type="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Customer">Customer</option>
          </select>
        </div>

        {/* User Count */}
        <p className="users-count">
          Showing {filteredUsers.length > 0 ? startIndex + 1 : 0}
          {" - "}
          {Math.min(startIndex + PAGE_SIZE, filteredUsers.length)}
          {" of "}
          {filteredUsers.length} users
        </p>

        {/* Table */}
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>

                    <td>
                      <span className="user-role">
                        {user.role}
                      </span>
                    </td>

                    <td>
                      <div className="user-actions">
                        <button
                          type="button"
                          className="edit-user-btn"
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-user-btn"
                          onClick={() => handleDelete(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-message">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>

            <div className="pagination-pages">
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  type="button"
                  key={page}
                  className={safePage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;

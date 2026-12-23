
import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

const initialProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    stock: 35,
    status: "Active",
    image: "https://placehold.co/80x80/eef2ff/334155?text=Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 3999,
    stock: 12,
    status: "Active",
    image: "https://placehold.co/80x80/eef2ff/334155?text=Watch",
  },
  {
    id: 3,
    name: "Office Backpack",
    category: "Accessories",
    price: 1499,
    stock: 0,
    status: "Inactive",
    image: "https://placehold.co/80x80/f1f5f9/334155?text=Bag",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1999,
    stock: 8,
    status: "Active",
    image: "https://placehold.co/80x80/eef2ff/334155?text=Speaker",
  },
  {
    id: 5,
    name: "Running Shoes",
    category: "Fashion",
    price: 2999,
    stock: 22,
    status: "Active",
    image: "https://placehold.co/80x80/f1f5f9/334155?text=Shoes",
  },
  {
    id: 6,
    name: "Travel Mug",
    category: "Home",
    price: 799,
    stock: 4,
    status: "Active",
    image: "https://placehold.co/80x80/f1f5f9/334155?text=Mug",
  },
];

const emptyForm = {
  name: "",
  category: "Electronics",
  price: "",
  stock: "",
  status: "Active",
  image: "",
};

const getSavedProducts = () => {
  try {
    const saved = localStorage.getItem("adminpro_products");
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : initialProducts;
    }
    return initialProducts;
  } catch (error) {
    console.error("Unable to load products:", error);
    return initialProducts;
  }
};

function Products() {
  const [products, setProducts] = useState(getSavedProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const notify = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      product.category === categoryFilter;

    const matchesStock =
      stockFilter === "All" ||
      (stockFilter === "In Stock" && product.stock > 0) ||
      (stockFilter === "Out of Stock" && product.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const safePage = Math.max(1, Math.min(currentPage, totalPages || 1));

  const currentProducts = filteredProducts.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter, stockFilter]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "adminpro_products",
        JSON.stringify(products)
      );
    } catch (error) {
      console.error("Unable to save products:", error);
      notify("Unable to save products.", "error");
    }
  }, [products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const closeForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!name || form.price === "" || form.stock === "") {
      notify("Please complete all required fields.", "error");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      notify("Please enter a valid product price.", "error");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      notify("Stock must be a non-negative whole number.", "error");
      return;
    }

    const productData = {
      ...form,
      name,
      price,
      stock,
      image: form.image.trim(),
    };

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? { ...product, ...productData }
            : product
        )
      );

      notify("Product updated successfully!");
    } else {
      setProducts((previous) => [
        ...previous,
        { id: Date.now(), ...productData },
      ]);

      notify("Product added successfully!");
    }

    closeForm();
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      status: product.status,
      image: product.image || "",
    });

    setEditingId(product.id);
    setShowForm(true);
    setMessage("");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );

    notify("Product deleted successfully!");
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div className="products-page page-content">
      <div className="products-heading">
        <div>
          <h2>Products Management</h2>
          <p>Manage your product catalogue and inventory.</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => {
            closeForm();
            setShowForm(true);
            setMessage("");
          }}
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      {message && (
        <div className={`product-alert ${messageType}`} role="status">
          {message}
          <button onClick={() => setMessage("")} aria-label="Close">
            ×
          </button>
        </div>
      )}

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h3>{editingId !== null ? "Edit Product" : "Add New Product"}</h3>

          <input
            name="name"
            placeholder="Product name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Accessories</option>
            <option>Home</option>
            <option>Other</option>
          </select>

          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price (₹)"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            placeholder="Stock quantity"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <input
            name="image"
            type="url"
            placeholder="Product image URL (optional)"
            value={form.image}
            onChange={handleChange}
          />

          <div className="product-form-actions">
            <button type="submit" className="add-product-btn">
              {editingId !== null ? "Update Product" : "Save Product"}
            </button>
            <button
              type="button"
              className="cancel-product-btn"
              onClick={closeForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="products-card">
        <div className="products-toolbar">
          <div className="product-search">
            <Search size={18} />
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
            <option value="Home">Home</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
          >
            <option value="All">All Stock</option>
            <option value="In Stock">In Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        <p className="products-count">
          Showing {filteredProducts.length > 0
            ? (safePage - 1) * pageSize + 1
            : 0}
          {" - "}
          {Math.min(safePage * pageSize, filteredProducts.length)}
          {" of "}{filteredProducts.length} products
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentProducts.length > 0 ? (
                currentProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-info">
                        <img
                          src={
                            product.image ||
                            "https://placehold.co/80x80?text=Product"
                          }
                          alt={product.name}
                          onError={(e) => {
                            e.currentTarget.src =
                              "https://placehold.co/80x80?text=Product";
                          }}
                        />
                        <strong>{product.name}</strong>
                      </div>
                    </td>

                    <td>{product.category}</td>
                    <td>{formatPrice(product.price)}</td>

                    <td>
                      <span className={product.stock > 0 ? "stock-in" : "stock-out"}>
                        {product.stock > 0
                          ? `${product.stock} in stock`
                          : "Out of stock"}
                      </span>
                    </td>

                    <td>
                      <span className={`product-status ${product.status.toLowerCase()}`}>
                        {product.status}
                      </span>
                    </td>

                    <td>
                      <div className="product-actions">
                        <button
                          className="edit-product-btn"
                          onClick={() => handleEdit(product)}
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="delete-product-btn"
                          onClick={() => handleDelete(product.id)}
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-products">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={safePage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={safePage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}

            <button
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

export default Products;

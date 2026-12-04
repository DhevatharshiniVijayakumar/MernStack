
import { useEffect, useState } from "react";
import axios from "axios";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  AlertTriangle,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Boxes,
  TrendingUp,
  ImagePlus
} from "lucide-react";
import "./App.css";

const API = "http://localhost:5001/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    availability: "Available"
  });

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const response = await axios.get(API);
      setProducts(response.data);
    } catch (error) {
      console.error("Fetch products error:", error);
      alert("Unable to fetch products. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // RESET FORM
  const resetForm = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setForm({
      name: "",
      price: "",
      category: "",
      stock: "",
      availability: "Available"
    });

    setImageFile(null);
    setImagePreview("");
    setEditingId(null);
    setShowForm(false);
  };

  // IMAGE SELECTION
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG, GIF and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB.");
      e.target.value = "";
      return;
    }

    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // CREATE / UPDATE PRODUCT AND UPLOAD IMAGE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (uploading) return;

    setUploading(true);

    const productData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      availability:
        Number(form.stock) > 0 ? "Available" : "Out of Stock"
    };

    try {
      let productId = editingId;

      // STEP 1: SAVE PRODUCT DETAILS
      if (editingId) {
        await axios.put(
          `${API}/${editingId}`,
          productData
        );
      } else {
        const response = await axios.post(
          API,
          productData
        );

        productId = response.data.product._id;
      }

      // STEP 2: UPLOAD IMAGE TO CLOUDINARY
      if (imageFile) {
        const formData = new FormData();

        formData.append("file", imageFile);

        await axios.post(
          `${API}/${productId}/upload`,
          formData
        );
      }

      alert(
        imageFile
          ? "Product saved and image uploaded successfully!"
          : "Product saved successfully!"
      );

      resetForm();
      await fetchProducts();

    } catch (error) {
      console.error("Product operation error:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!"
      );
    } finally {
      setUploading(false);
    }
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
      availability: product.availability
    });

    setEditingId(product._id);
    setImageFile(null);
    setImagePreview(product.imageUrl || "");
    setShowForm(true);
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);

      alert("Product deleted successfully!");

      await fetchProducts();
    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete product."
      );
    }
  };

  // SEARCH FILTER
  const filteredProducts = products.filter((product) =>
    (product.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (product.category || "").toLowerCase().includes(search.toLowerCase())
  );

  // DASHBOARD STATISTICS
  const available = products.filter(
    (p) => p.availability === "Available"
  ).length;

  const outOfStock = products.filter(
    (p) => p.availability === "Out of Stock"
  ).length;

  const totalStock = products.reduce(
    (sum, p) => sum + Number(p.stock || 0),
    0
  );

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <Boxes size={24} />
          </div>

          <h2>
            Stockify<span>.</span>
          </h2>
        </div>

        <p className="menu-label">MENU</p>

        <div className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="nav-item">
          <Package size={19} />
          Products
        </div>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">BM</div>

            <div>
              <strong>Admin</strong>
              <small>Product Manager</small>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">

          <div>
            <h1>Dashboard</h1>
            <p>
              Welcome back! Here's your inventory overview.
            </p>
          </div>

          <button
            className="add-btn"
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add Product
          </button>

        </header>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon purple">
              <ShoppingBag />
            </div>

            <p>Total Products</p>
            <h2>{products.length}</h2>
            <small>Products in inventory</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Package />
            </div>

            <p>Available Products</p>
            <h2>{available}</h2>
            <small>Ready for sale</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <AlertTriangle />
            </div>

            <p>Out of Stock</p>
            <h2>{outOfStock}</h2>
            <small>Need restocking</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <TrendingUp />
            </div>

            <p>Total Stock</p>
            <h2>{totalStock}</h2>
            <small>Units available</small>
          </div>

        </section>

        {/* PRODUCT INVENTORY */}
        <section className="products-section">

          <div className="section-heading">

            <div>
              <h2>Product Inventory</h2>
              <p>Manage and monitor your products.</p>
            </div>

            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          {loading ? (
            <p className="empty-state">
              Loading products...
            </p>
          ) : (

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>IMAGE</th>
                    <th>PRODUCT</th>
                    <th>CATEGORY</th>
                    <th>PRICE</th>
                    <th>STOCK</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (

                      <tr key={product._id}>

                        {/* PRODUCT IMAGE */}
                        <td>
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="table-product-image"
                            />
                          ) : (
                            <div className="table-image-placeholder">
                              <Package size={19} />
                            </div>
                          )}
                        </td>

                        <td className="product-name">
                          {product.name}
                        </td>

                        <td>{product.category}</td>

                        <td>
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </td>

                        <td>{product.stock}</td>

                        <td>
                          <span
                            className={
                              product.availability === "Available"
                                ? "status available"
                                : "status unavailable"
                            }
                          >
                            {product.availability}
                          </span>
                        </td>

                        {/* ACTIONS */}
                        <td>
                          <div className="action-buttons">

                            <button
                              className="edit-btn"
                              title="Edit product"
                              onClick={() => handleEdit(product)}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              className="delete-btn"
                              title="Delete product"
                              onClick={() => handleDelete(product._id)}
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="7" className="empty-state">
                        No products found. Add your first product!
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

        {/* ADD / EDIT PRODUCT MODAL */}
        {showForm && (

          <div className="modal-overlay">

            <div className="modal">

              <div className="modal-header">

                <div>
                  <h2>
                    {editingId ? "Edit Product" : "Add New Product"}
                  </h2>

                  <p>Enter your product details below.</p>
                </div>

                <button
                  type="button"
                  className="close-btn"
                  onClick={resetForm}
                  disabled={uploading}
                >
                  <X />
                </button>

              </div>

              <form onSubmit={handleSubmit}>

                {/* PRODUCT IMAGE */}
                <label>Product Image</label>

                <div className="image-upload-box">

                  {imagePreview ? (

                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="image-preview"
                    />

                  ) : (

                    <div className="image-placeholder">
                      <ImagePlus size={35} />
                      <p>Choose a product image</p>
                    </div>

                  )}

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleImageChange}
                    disabled={uploading}
                  />

                  <small>
                    JPG, PNG, GIF or WEBP. Maximum size: 5MB.
                  </small>

                  {editingId && imagePreview && !imageFile && (
                    <small>
                      Current image. Select another file to replace it.
                    </small>
                  )}

                </div>

                {/* PRODUCT NAME */}
                <label>Product Name</label>

                <input
                  type="text"
                  placeholder="Enter product name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value
                    })
                  }
                  required
                  disabled={uploading}
                />

                {/* CATEGORY */}
                <label>Category</label>

                <input
                  type="text"
                  placeholder="Enter category"
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value
                    })
                  }
                  required
                  disabled={uploading}
                />

                {/* PRICE AND STOCK */}
                <div className="form-row">

                  <div>
                    <label>Price (₹)</label>

                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0"
                      value={form.price}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          price: e.target.value
                        })
                      }
                      required
                      disabled={uploading}
                    />
                  </div>

                  <div>
                    <label>Stock Quantity</label>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      placeholder="0"
                      value={form.stock}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          stock: e.target.value
                        })
                      }
                      required
                      disabled={uploading}
                    />
                  </div>

                </div>

                {/* BUTTONS */}
                <div className="modal-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={resetForm}
                    disabled={uploading}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="add-btn"
                    disabled={uploading}
                  >
                    {uploading
                      ? "Saving & Uploading..."
                      : editingId
                        ? "Save Changes"
                        : "Add Product"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default App;


import { useState } from "react";
import Navigation from "./navigation.jsx";
import Footer from "./footer.jsx";
import { useConnections } from "./connectionContext.jsx";
import "../App.css";

const categories = [
  "All Categories",
  "Clothes",
  "Toys",
  "Books",
  "Furniture",
  "Other",
];

function Borrow() {
  const { items, setItems } = useConnections();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const [newItem, setNewItem] = useState({
    name: "",
    description: "",
    category: "Clothes",
    owner: "You",
    image: "",
  });

  const filteredItems = items.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText) ||
      item.owner.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All Categories" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Choose an image from your computer.
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please choose a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setNewItem((currentItem) => ({
        ...currentItem,
        image: reader.result,
      }));
      setMessage("");
    };

    reader.onerror = () => {
      setMessage("The image could not be read. Please try another file.");
    };

    reader.readAsDataURL(file);
  };

  // Record a borrow request.
  const handleBorrow = (id) => {
    const selectedItem = items.find((item) => item.id === id);

    if (!selectedItem || selectedItem.status !== "Available") {
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, status: "Borrowed" } : item
      )
    );

    setMessage(
      `Your borrow request for "${selectedItem.name}" has been recorded.`
    );
  };

  // Share a new item.
  const handleAddItem = (event) => {
    event.preventDefault();

    if (!newItem.name.trim() || !newItem.description.trim()) {
      setMessage("Please enter the item name and description.");
      return;
    }

    const item = {
      ...newItem,
      id: Date.now(),
      name: newItem.name.trim(),
      description: newItem.description.trim(),
      image:
        newItem.image ||
        "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80",
      status: "Available",
    };

    setItems((currentItems) => [item, ...currentItems]);

    setNewItem({
      name: "",
      description: "",
      category: "Clothes",
      owner: "You",
      image: "",
    });

    const fileInput = document.getElementById("borrow-item-image");
    if (fileInput) fileInput.value = "";

    setCategory("All Categories");
    setSearch("");
    setShowForm(false);
    setMessage("Your item has been shared successfully!");
  };

  return (
    <>
      <Navigation />

      <main className="borrow-page">
        <section className="borrow-heading">
          <div>
            <h1>Borrow &amp; Share</h1>
            <p>Share baby items with other mothers in your community</p>
          </div>

          <button
            type="button"
            className="borrow-share-button"
            onClick={() => {
              setShowForm((previous) => !previous);
              setMessage("");
            }}
          >
            <span aria-hidden="true">+</span>
            {showForm ? "Cancel" : "Share Item"}
          </button>
        </section>

        {message && (
          <div className="borrow-message" role="status">
            <span>{message}</span>
            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        {showForm && (
          <form className="borrow-form" onSubmit={handleAddItem}>
            <h2>Share an Item</h2>

            <label htmlFor="borrow-item-name">Item name</label>
            <input
              id="borrow-item-name"
              type="text"
              placeholder="e.g. Baby stroller"
              value={newItem.name}
              onChange={(event) =>
                setNewItem((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              required
            />

            <label htmlFor="borrow-item-description">Description</label>
            <textarea
              id="borrow-item-description"
              placeholder="Describe your item..."
              value={newItem.description}
              onChange={(event) =>
                setNewItem((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              required
            />

            <label htmlFor="borrow-item-category">Category</label>
            <select
              id="borrow-item-category"
              value={newItem.category}
              onChange={(event) =>
                setNewItem((current) => ({
                  ...current,
                  category: event.target.value,
                }))
              }
            >
              {categories
                .filter((itemCategory) => itemCategory !== "All Categories")
                .map((itemCategory) => (
                  <option key={itemCategory} value={itemCategory}>
                    {itemCategory}
                  </option>
                ))}
            </select>

            <label htmlFor="borrow-item-image">
              Choose an image from your computer (optional)
            </label>
            <input
              id="borrow-item-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {newItem.image && (
              <div style={{ marginTop: "12px", marginBottom: "16px" }}>
                <p style={{ marginBottom: "8px" }}>Image preview:</p>
                <img
                  src={newItem.image}
                  alt="Preview of your selected baby item"
                  style={{
                    display: "block",
                    width: "100%",
                    maxWidth: "260px",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />

                <button
                  type="button"
                  className="cancel-button"
                  style={{ marginTop: "10px" }}
                  onClick={() => {
                    setNewItem((current) => ({ ...current, image: "" }));
                    const fileInput =
                      document.getElementById("borrow-item-image");
                    if (fileInput) fileInput.value = "";
                  }}
                >
                  Remove image
                </button>
              </div>
            )}

            <button type="submit" className="borrow-submit-button">
              Share Item
            </button>
          </form>
        )}

        <section
          className="borrow-filters"
          aria-label="Search and filter baby items"
        >
          <div className="borrow-search-box">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search items..."
              aria-label="Search items by name, description, or owner"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            className="borrow-category-select"
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((itemCategory) => (
              <option key={itemCategory} value={itemCategory}>
                {itemCategory}
              </option>
            ))}
          </select>
        </section>

        <section
          className="borrow-items-grid"
          aria-label="Available baby items"
        >
          {filteredItems.map((item) => (
            <article className="borrow-item-card" key={item.id}>
              <div className="borrow-item-image-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="borrow-item-image"
                  loading="lazy"
                />

                <span
                  className={`borrow-status ${
                    item.status === "Available"
                      ? "borrow-status-available"
                      : "borrow-status-borrowed"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="borrow-item-content">
                <div className="borrow-item-title-row">
                  <h2>{item.name}</h2>
                  <span
                    className={`borrow-category-tag borrow-tag-${item.category.toLowerCase()}`}
                  >
                    {item.category}
                  </span>
                </div>

                <p className="borrow-item-description">
                  {item.description}
                </p>

                <div className="borrow-item-owner">
                  <span className="borrow-owner-avatar" aria-hidden="true">
                    {item.owner.charAt(0).toUpperCase()}
                  </span>
                  <span>by {item.owner}</span>
                </div>

                <button
                  type="button"
                  className="borrow-request-button"
                  disabled={item.status !== "Available"}
                  onClick={() => handleBorrow(item.id)}
                >
                  {item.status === "Available"
                    ? "Request to Borrow"
                    : "Currently Borrowed"}
                </button>
              </div>
            </article>
          ))}
        </section>

        {filteredItems.length === 0 && (
          <div className="borrow-empty-state">
            <span aria-hidden="true">♡</span>
            <h2>No items found</h2>
            <p>Try another search or select a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All Categories");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        <p className="borrow-items-count">
          Showing {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "item" : "items"}
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Borrow;

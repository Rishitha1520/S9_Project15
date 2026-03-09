import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function AdminId({ setRole }) {

  const [clothes, setClothes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const navigate = useNavigate();

  useEffect(() => {
    fetchClothing();
  }, []);

  const fetchClothing = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://fakestoreapi.com/products");
      setClothes(res.data);
    } catch (error) {
      console.error("Error fetching data", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClothes = clothes.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const deleteItem = (id) => {
    if (window.confirm("Delete this item?")) {
      setClothes(clothes.filter((item) => item.id !== id));
    }
  };

  const logout = () => {
    localStorage.removeItem("role");
    if (setRole) setRole(null);
    navigate("/");
  };

  const categories = ["all", "men's clothing", "women's clothing"];

  return (
    <div className="admin-bg">

      <div className="admin-container">

        {/* Header */}
        <div className="admin-header">
          <h2>Admin Dashboard</h2>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        {/* Controls */}
        <div className="admin-controls">

          <input
            type="text"
            placeholder="Search product..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            className="filter-select"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

        </div>

        <p className="product-count">
          Total Products: {filteredClothes.length}
        </p>

        {/* Products */}
        {loading ? (
          <div className="loader"></div>
        ) : (
          <div className="product-grid">

            {filteredClothes.map((item) => (
              <motion.div
                key={item.id}
                className="product-card"
                whileHover={{ scale: 1.05 }}
              >

                <img src={item.image} alt={item.title} />

                <h6>{item.category}</h6>

                <h4>{item.title}</h4>

                <p className="price">${item.price}</p>

                <div className="card-buttons">

                  <button className="edit-btn">
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteItem(item.id)}
                  >
                    Delete
                  </button>

                </div>

              </motion.div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default AdminId;
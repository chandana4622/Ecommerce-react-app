import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../common/util/api/axiosinstance";
import { TEXT } from "../../common/constants/textConstants";
import Footer from "../../components/ui/Footer";

function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    category: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams(); // check if editing

  useEffect(() => {
    if (id) {
      api
        .get(`/products/${id}`)
        .then((res) => setForm(res.data))
        .catch((err) => console.error("Fetch failed:", err));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price) {
      setError("Title and Price are required");
      return;
    }

    try {
      if (id) {
        await api.put(`/products/${id}`, form);
        alert("✅ Product updated successfully");
      } else {
        await api.post("/products", form);
        alert("✅ Product added successfully");
      }
      navigate("/");
    } catch (err) {
      console.error("Error saving product:", err);
      setError("Failed to save product");
    }
  };

  return (
    <>
    <div className="container col-md-5 mt-5">
      {/* Add/Edit Badge */}
      

      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white text-center">
          <h4 className="mb-0">{id ? "Edit Product" : "Add Product"}</h4>
        </div>

        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <input
              name="title"
              placeholder="Title"
              className="form-control mb-3"
              value={form.title}
              onChange={handleChange}
            />
            <input
              name="category"
              placeholder="Category"
              className="form-control mb-3"
              value={form.category}
              onChange={handleChange}
            />
            <textarea
              name="description"
              placeholder="Description"
              className="form-control mb-3"
              rows="3"
              value={form.description}
              onChange={handleChange}
            />
            <input
              name="image"
              placeholder="Image URL"
              className="form-control mb-3"
              value={form.image}
              onChange={handleChange}
            />
            <input
              name="price"
              type="number"
              placeholder="Price"
              className="form-control mb-3"
              value={form.price}
              onChange={handleChange}
            />

            <button type="submit" className="btn btn-primary w-100">
              {id ? "Update Product" : "Add Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
    <Footer/>
    </>
    

  );
}

export default AddProduct;

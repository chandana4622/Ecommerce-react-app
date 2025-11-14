import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../common/util/api/axiosinstance";
import { TEXT } from "../../common/constants/textConstants";
import Footer from "../../components/ui/Footer";


function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    price: "",
    category: "",
    stock: "",
    rating: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  //  Fetch existing product by ID
  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/products/${id}`);
        setForm(res.data);
      } catch (err) {
        // console.error("Fetch failed:", err);
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price) {
      setError("Title and Price are required");
      return;
    }

    try {
      await api.put(`/products/${id}`, form);
      alert("✅ Product updated successfully");
      navigate(`/products/${id}`); // Go back to product details page
    } catch (err) {
      console.error("Error updating product:", err);
      setError("Failed to update product");
    }
  };

  if (loading) return <div className="text-center my-5">{TEXT.LOADING}</div>;
  if (error)
    return <div className="text-danger text-center my-5">{TEXT.ERROR}</div>;

  return (
    <> 
    <div className="container col-md-5 mt-5">
     

      <div className="card shadow-sm border-0">
        <div className="card-header bg-primary text-white text-center">
          <h4 className="mb-0">Edit Product</h4>
        </div>

        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleUpdate}>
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
            <input
              name="stock"
              type="number"
              placeholder="Stock"
              className="form-control mb-3"
              value={form.stock}
              onChange={handleChange}
            />

            <button type="submit" className="btn btn-primary w-100">
              Update Product
            </button>
          </form>
        </div>
      </div>
    </div>
    <Footer/>
    </>
    
  );
}

export default EditProduct;

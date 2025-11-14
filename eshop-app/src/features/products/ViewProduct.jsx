import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from "../../common/util/api/axiosinstance";
import { TEXT } from '../../common/constants/textConstants';
import Footer from "../../components/ui/Footer";


function ViewProduct() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <div>{TEXT.LOADING}</div>;
  if (error) return <div>{TEXT.ERROR}</div>;
  if (!product) return <div>No product found</div>;

  return (
<>
 <section className="container my-5">
      <div className="row align-items-center"> {/* Left: Product Image */} 
        <div className="col-md-6 text-center mb-4 mb-md-0">
           <img src={product.image} alt={product.title} className="img-fluid rounded shadow-sm" style={{ maxHeight: "400px", objectFit: "contain" }} onError={(e) => (e.target.src = "https://via.placeholder.com/400x400?text=Image+Not+Found") } /> </div> {/* Right: Product Info */} <div className="col-md-6"> <h2 className="fw-bold mb-3">{product.title}</h2> <p className="text-muted mb-2">{product.category}</p> <h4 className="text-success mb-3">${product.price}</h4> <p className="mb-4">{product.description}</p> {product.rating && ( <div className="mb-3"> <span className="badge bg-warning text-dark"> ⭐ {product.rating} </span> </div> )} {product.stock && ( <p className="text-muted">In stock: {product.stock}</p> )}
            <div className="d-flex"> 
              <button className="btn btn-primary me-3">
                 <i className="fa fa-shopping-cart me-2"></i>Add to Cart </button> 
  <button className="btn btn-outline-primary" onClick={() => navigate(`/editproduct/${product.id}`)} >
                   <i className="fa fa-pencil me-2"></i>Edit Product </button>
                    </div> 
                   
                     </div> </div>
      </section> 
      <Footer />
</>


   
  );
}

export default ViewProduct;
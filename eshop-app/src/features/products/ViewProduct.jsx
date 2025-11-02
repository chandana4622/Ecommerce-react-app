import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from "../../common/util/api/axiosinstance";
import { TEXT } from '../../common/constants/textConstants';


function ViewProduct() {
  const { id } = useParams();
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

 <section className="container my-5">
      <div className="row g-4">
        <div className="col-md-3" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <div className="card-body">
                <h5 className="card-title text-truncate">{product.title}</h5>
                <p className="card-text small text-muted">{product.description}</p>
                <p className="fw-bold">${product.price}</p>

                <button  className="btn btn-primary w-100"> Add to Cart</button>
                {/* <button
                  className="btn btn-primary w-100"
                  onClick={() => handleAdd(prd)}
                >
                  Add to Cart
                </button> 

                {addedProductId === prd.id && (
                  <p className="text-success text-center mt-2 small">
                    Item added to cart!
                  </p>
                )} */}
              </div>
            </div>
          </div>
      </div>
      </section>

   
  );
}

export default ViewProduct;

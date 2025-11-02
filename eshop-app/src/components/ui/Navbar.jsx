import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet,Link, useNavigate } from 'react-router-dom';
import { setsearchInput } from '../../features/products/productSlice.js';
import Footer from './Footer';
import { TEXT } from '../../common/constants/textConstants';


function Navbar() {
    const[search,setSearch]= useState();
    const dispatch = useDispatch();
    const navigate= useNavigate();

    function handleSearch(){
      dispatch(setsearchInput(search));
      // setSearch();
     
      

    }
const handleHome = () => {
    dispatch(setsearchInput("")); 
    setSearch(""); 
    navigate("/"); 
  };
     const myStyle = {
    backgroundColor: '#0f0f32'
    
  };
    return ( 
        <>
            <nav className="navbar navbar-expand-lg" style={myStyle}>

      <div className="container-fluid d-flex align-items-center justify-content-between">
        

           
              <div className="d-flex align-items-center">
          <Link to="/" onClick={handleHome} className="navbar-brand h2 text-white">
           {TEXT.APP_NAME}
          </Link>
        </div>


                {/* search button */}
               <div className="d-flex flex-grow-1 justify-content-center">
          <div className="input-group w-50">
            <input
              type="text"
              className="form-control"
              placeholder="Type here..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-outline-secondary" type="button" onClick={handleSearch}>
              <i className="fa fa-search"></i>
            </button>
          </div>
        </div>
                <div className="d-flex align-items-center">
          <ul className="navbar-nav d-flex flex-row gap-3 mb-0">
            <li className="nav-item">
              <Link to={"/"} className="nav-link text-white"> Products</Link>
             
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/cart">Cart</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/addproduct">
                 <i className="fa fa-user" aria-hidden="true"></i>
                Admin</Link>
            </li>
          </ul>
        </div>
           

        </div> 
        </nav>
        <Outlet/> 
        <Footer/>
        </>
     );
}

export default Navbar;
import React from 'react';
import { Link } from 'react-router';

const navbar = () => {
    return (
        
     <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
  
    <a className="btn btn-ghost text-xl">daisyUI</a>
  </div>
  <div className="navbar-center  ">
    <ul className="menu menu-horizontal px-1">
      <li><Link to="/register">Register</Link></li>
      <li><Link to="/login">Login</Link></li>
     
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn">Button</a>
  </div>
</div>
    );
};

export default navbar;
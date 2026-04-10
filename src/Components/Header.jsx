import React from 'react'
import {Link} from 'react-router-dom'

import "../index.css";

const Header = () => {
  return (
    <nav >
       <h1>AIRLINE Management</h1>
      <ul className='navbar'>
        <li ><Link to ="/Create">Create </Link></li>
        <li ><Link to ="/modify">Modify </Link></li>
        <li ><Link to ="/delete">Delete </Link></li>
        <li ><Link to ="/view">View </Link></li>

      </ul>
    </nav>
  )
}

export default Header

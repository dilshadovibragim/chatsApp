import React from 'react';
import logo from "../../images/logo.png"
import "./search.css"

const Search = () => {
    return (
        <div>
          <form action="" className="search-user-form">
            <img className='form__logo' src={logo} alt="" width={80}/>
          <input
            type="text"
            name=""
            id=""
            placeholder="Search"
            className="search-user-input"
          />
        </form>

        <h2 className='title'>All users</h2>
        </div>
    );
};

export default Search;
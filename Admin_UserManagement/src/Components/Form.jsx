import React from 'react';
import './Form.css';
import { useState } from 'react';
import Details from './Details';
import {Link} from "react-router-dom";

const Form = ({data,setData}) => {
    const [name, setName] = useState('');
    const [email,setEmail] = useState('');
    const [label,setLabel] = useState('');
    const [drop,setDrop] = useState('');

    const handleSubmit = (e)=>{
      e.preventDefault();
      setData([...data,{name,email, status: label , adGroup: drop}]);
      setName('');
      setEmail('');
      setLabel('');
      setDrop('');
      alert('Data Added Successfully');
    }

  return (
    <>
    <div className="form-container">
     <h1 className="page-heading">Admin: User Management</h1>
      <Link to="/settings" className="settings-link">Settings</Link>
      <form className="custom-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Add User</h2>

        {/* Name */}
        <div className="form-group">
          <label htmlFor="nameInput">Name</label>
          <input 
            type="text" 
            className="form-control" 
            id="nameInput" 
            placeholder="Enter full name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="emailInput">Email Address</label>
          <input 
            type="email" 
            className="form-control" 
            id="emailInput" 
            placeholder="Enter email"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Status</label>
          <div className="status-options">
            <label className="status-label">
              <input 
                type="radio" 
                name="statusOptions" 
                value="active" 
                checked = {label === "active"}
                onChange={(e)=>setLabel(e.target.value)}
                required
              />
              Active
            </label>
            <label className="status-label">
              <input 
                type="radio" 
                name="statusOptions" 
                value="inactive"
                checked = {label === "inactive"}
                onChange={(e)=> setLabel(e.target.value)}
                required
              />
              Inactive
            </label>

            {}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="adGroup">AD Group</label>
          <select className="form-control" id="adGroup" value={drop} onChange={(e)=>setDrop(e.target.value)} required>
            <option>-- Select AD Group --</option>
            <option value="wealth-compliance">Wealth Compliance</option>
            <option value="wealth-user-admin">Wealth User Admin</option>
            <option value="global-user">Global User</option>
          </select>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-submit">Submit</button>
      </form>
     <Link to="/details" className="btn btn-warning blink-btn">
  Details
</Link>
    </div>
      
    </>
  );
};

export default Form;

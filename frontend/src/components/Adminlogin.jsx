import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Adminlogin = () => {
    const[form,setform]=useState({
    email:"",
    password:""
    })
     const navigate = useNavigate();
     const handleChange=e=>{
    setform({...form,[e.target.name]:e.target.value})
     }
     const handleSubmit= async(e)=>{
        e.preventDefault();
        try {
          const res =await axios.post('http://localhost:5000/api/admin/login',form);
          if(res.data.token){
            localStorage.setItem('adminToken',res.data.token);
            alert(res.data.message);
            navigate('/admin/addProduct');
          }
        } catch (error) {
          const msg = error.response.data?.message || 'Login failed';
          alert('failed to login: ' + msg);
          console.error('Login error:', error);
        }
     }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Admin login</h2>
        <input type="email" name="email" placeholder="email" value={form.email} onChange={handleChange} required/>
        <input type="password" name="password" placeholder="password" value={form.password} onChange={handleChange} required/>
        <button type="submit">Login</button>
    
      </form>
    </div>
  )
}

export default Adminlogin

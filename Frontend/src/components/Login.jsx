import React , { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail ] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const res = await axios.post("http://localhost:5000/api/login", {email, password});
            if(res.data.status === 1){
                localstorage.setItem("token", res.data.token);
                localstorage.setItem("user", JSON.stringify(res.data.user));
                toast.success("Login successful");
                windows.location.href = "/";
            }
        }catch(err){
            toast.error(err.response?.data?.message || "Login Failed");
        }
    }
    return(
            <div>
                <div>
                    <h2>Welcome Back</h2>
                    <form onSubmit={handleSubmit}>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Enter email"/>
                        <input type="password" value={password} placeholder="Enter password" onChange={(e) => setPassword(e.target.value)} required/>
                        <button type="submit">Login</button>
                    </form>
                    <p>Create an account<Link to="/register">Register</Link></p>
                </div>
            </div>
    );
};

export default Login();
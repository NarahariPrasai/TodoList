import React, { useState } from  'react';
import axios from 'axios';
import {toast} from 'react-toastify';
import {Link} from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e,preventDefault();
        try{
            const res = await axios.post("http://localhost:5000/api/login", {email, password});
            if(res.data.status ===1){
                localstorage.setItem("token", res.data.token);
                localstorage.setItem ("user", JSON.stringify(res.data.user));
                toast.success("Login successful");
                window.location.href = "/";
            }
        }catch (err){
            toast.error(err.response?.data?.message || "Login failed");
        }
    };

    return(
        <div>
            <div>
                
            </div>
        </div>
    );
};
export default Login;
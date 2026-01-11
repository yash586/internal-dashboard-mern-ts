import { useState } from "react";
import { loginUser } from "../services/auth.service";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () =>{
    const navigate = useNavigate();
    const { setToken } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const response = await loginUser({email, password});
            const { token } = response;
            localStorage.setItem("token", token);
            setToken(token);
            alert("Login Successful");
            navigate("/Dashboard");
        } catch (error) {
            alert("Invalid Credentials");
        }
    }
    return(
        <div>
            <h2>Login</h2>

            <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input placeholder="Password" type="password" value={password} onChange={ (e)=>setPassword(e.target.value)}/>
            <button onClick={handleLogin}>Login</button>
        </div>
    )
};

export default Login;
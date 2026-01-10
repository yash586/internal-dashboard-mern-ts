import { useState } from "react";
import { loginUser } from "../services/auth.service";

const Login = () =>{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
            const { token } = await loginUser({email, password});
            localStorage.setItem("token", token);
            alert("Login Successful");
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
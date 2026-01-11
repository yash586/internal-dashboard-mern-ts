import { useEffect, useState } from "react";
import { getProfile } from "../services/auth.service";
import { useLogout } from "../hooks/useLogout";

const Dashboard = () =>{
    const [user, setUser] = useState<any>(null);
    const logout = useLogout();
    useEffect(() =>{
        const fetchProfile = async () =>{
            const data = await getProfile();
            setUser(data);
        };
        fetchProfile();
    },[]);
    return (
        <div>
            <h2>Dashboard</h2>
            {user && (
                <>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                </>
            )}
            <div>
                <button onClick={logout}>Logout</button>
            </div>
        </div>
    )
}

export default Dashboard;
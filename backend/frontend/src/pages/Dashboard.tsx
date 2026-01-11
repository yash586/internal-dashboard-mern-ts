import { useEffect, useState } from "react";
import { getProfile } from "../services/auth.service";
import Navbar  from "../components/Navbar";

const Dashboard = () =>{
    const [user, setUser] = useState<any>(null);

    useEffect(() =>{
        const fetchProfile = async () =>{
            const data = await getProfile();
            setUser(data);
        };
        fetchProfile();
    },[]);
    return (
        <div>
            <Navbar />
            <h2>Dashboard</h2>
            {user && (
                <>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                </>
            )}
        </div>
    )
}

export default Dashboard;
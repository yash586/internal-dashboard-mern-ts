import { useLogout } from "../hooks/useLogout";

const navBar = () =>{
    const logout = useLogout();
    return <button onClick={logout}>Logout</button>
};

export default navBar;
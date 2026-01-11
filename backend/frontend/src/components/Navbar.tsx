import { useLogout } from "../hooks/useLogout";

const Navbar = () =>{
    const logout = useLogout();
    return(
        <nav>
            <button onClick={logout}>Logout</button>
        </nav>
    )
};

export default Navbar;
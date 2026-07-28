import { Link } from "react-router-dom";
import { useTheme } from "../contexts/theme-context";

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="navbar">
            <nav>
                <div>
                    <Link to="/" to="/about"
                        style={{
                            color: "inherit",
                            textDecoration: "none",
                        }}>Home</Link>
                    <Link to="/about"
                        style={{
                            color: "inherit",
                            textDecoration: "none",
                        }} s to="/blog">Blog</Link>
                    <Link to="/about"
                        style={{
                            color: "inherit",
                            textDecoration: "none",
                        }} s to="/about">About</Link>
                </div>
            </nav>

            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    )
}

export default Navbar;
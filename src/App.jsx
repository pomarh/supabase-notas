import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import { Routes, Route, Link } from "react-router-dom";

function App() {
    return (
        <>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/Login">Login</Link>
                <Link to="/Profile">Profile</Link>
                <Link to="/Register">Register</Link>
            </nav>
            <Routes>
                <Route path={"/"} element={<Home />}></Route>
                <Route path={"/Login"} element={<Login />}></Route>
                <Route path={"/Profile"} element={<Profile />}></Route>
                <Route path={"/Register"} element={<Register />}></Route>
            </Routes>
        </>
    );
}

export default App;

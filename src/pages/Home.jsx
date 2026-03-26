import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
    const { name, name2 } = useContext(AuthContext);
    return (
        <div>
            <h1>Home</h1>
            <p>{name}</p>
            <p>{name2}</p>
        </div>
    );
};

export default Home;

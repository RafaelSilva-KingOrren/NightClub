import Navbar from "../components/Navbar.jsx"
import Register from "../components/Register.jsx";
import Login from "../components/Login.jsx";
const Home = () => {

    const isRegistered = true;

    return (
        <div>
        
         <Navbar/>
         {!isRegistered ? <Register/> : <Login/>}     {/* operador ternario(?) es como un if y los (:) son los else*/}

        </div>
    )


}


export default Home;
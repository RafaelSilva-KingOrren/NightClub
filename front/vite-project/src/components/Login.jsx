import { useRef } from 'react';
import hoverSound from '../../src/assets/PM-sound.mp3';
const Login = () => {
    const audioRef = useRef(new Audio(hoverSound));
    const playSound = () => {
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.5;
        audioRef.current.play();
      };
    return (
        <div>
            <h1 onMouseEnter={playSound}>LOGIN</h1>

            <form>

                <label>USERNAME:</label>
                <input onClick={playSound} type="text" placeholder="Username" />

                <label>PASSWORD:</label>
                <input onClick={playSound} type="password" placeholder="Password" />

                <button className="button-gas" type="submit">Login</button>

            </form>
            
        </div>
    )


}


export default Login;
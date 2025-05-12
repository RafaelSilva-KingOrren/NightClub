import { useRef } from 'react';
import hoverSound from '../../src/assets/PM-sound.mp3';
const Register = () => {
    const audioRef = useRef(new Audio(hoverSound));
    const playSound = () => {
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.5;
        audioRef.current.play();
      };
    return (
        <div>
            <h1 onMouseEnter={playSound} >REGISTER</h1>

            <form>

                <label>USERNAME:</label>
                <input onClick={playSound} type="text" placeholder="Username"  />

                <label>PASSWORD:</label>
                <input onClick={playSound} type="password" placeholder="Password" />

                <label>EMAIL:</label>
                <input onClick={playSound} type="email" placeholder="Email" />

                <button className="button-gas" type="submit">Register</button>

            </form>

        </div>
    )


}


export default Register;
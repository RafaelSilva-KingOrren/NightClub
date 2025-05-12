import { useRef } from 'react';
import hoverSound from '../../src/assets/PM-sound.mp3';
const Navbar = () => {
    const audioRef = useRef(new Audio(hoverSound));
    const playSound = () => {
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 0.5;
        audioRef.current.play();
      };
    return (
        <nav className="navbar">  
            <a className="text-box button-gas" onMouseEnter={playSound}>HOME</a>
            <a className="text-box button-gas" onMouseEnter={playSound}>TURNOS</a>
            <a className="text-box button-gas" onMouseEnter={playSound}>REGISTER</a>
            <a className="text-box button-gas" onMouseEnter={playSound}>LOGIN</a>
        </nav>
    )
}

export default Navbar;
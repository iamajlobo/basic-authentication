import { NavLink } from "react-router-dom";

const NavBar = () => {

  const linkClass = ({isActive} : {isActive:boolean}) => (isActive) ? 'border-b border-white' : '';
  

  return (
    <header className="bg-black py-5 text-white">
      <nav className="max-w-6xl mx-auto flex justify-between items-center">
        <h1>AuthLobo</h1>
        <ul className="flex gap-5">
          <NavLink className={linkClass} to="/">Home</NavLink>
          <NavLink className={linkClass} to="/login">Login</NavLink>
          <NavLink className={linkClass} to="/register">Register</NavLink>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;

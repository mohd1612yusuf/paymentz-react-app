import { FcMenu } from "react-icons/fc";
import { navLinks } from "../utils/index";
import { useState } from "react";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <div className="navbar">
      <div className="container navbar-container">
        <div>
          <a href="#home">
            <h2 className="navbar-logo">PaymentZ</h2>
          </a>
        </div>

        <div>
          <ul className={`navbar-menu ${menu ? 'open' : ''}`}>
            {navLinks.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
          <FcMenu
            className="navbar-toggle"
            onClick={() => setMenu(!menu)}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;

import "./Nav.css";
import logo from "../../assets/p.jpg";
import { GiFamilyHouse, GiHamburgerMenu, GiWoodCabin } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { useState, useContext } from "react";
import {
  MdBedroomParent,
  MdOutlinePool,
  MdOutlineWhatshot,
} from "react-icons/md";
import { PiFarm } from "react-icons/pi";
import { LuTentTree } from "react-icons/lu";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { FaTreeCity } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { dataContext } from "../../Context/UserContext";

function Nav() {
  const [visible, setVisible] = useState(false);
  const { user, logout, setSearchQuery, selectedCategory, setSelectedCategory } = useContext(dataContext);
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    navigate("/");
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    navigate("/");
  };

  return (
    <div id="Nav">
      {visible ? (
        <div className="hamburger">
          {user ? (
            <div className="ham1" onClick={() => { logout(); setVisible(false); }}>Sign out</div>
          ) : (
            <>
              <Link to={"/login"} onClick={() => setVisible(false)}>
                <div className="ham1">Login</div>
              </Link>
              <Link to={"/signup"} onClick={() => setVisible(false)}>
                <div className="ham1">Sign up</div>
              </Link>
            </>
          )}
          <NavLink to={"/listing"} onClick={() => setVisible(false)}><div className="ham1">List your home</div></NavLink>
          <NavLink to={"/contact"} onClick={() => setVisible(false)}><div className="ham1">Center help</div></NavLink>
        </div>
      ) : (
        <div></div>
      )}
      <div className="nav1">
        <Link to={""} onClick={() => handleCategoryClick("All")}>
          <div className="logo">
            <img src={logo} alt="Logo" width="50px" />
            <h1>Private Property Rental</h1>
          </div>
        </Link>

        <div className="search">
          <input type="text" placeholder="Search Destination" onChange={handleSearch} />
          <button>
            <span>Search</span> <IoSearch />
          </button>
        </div>
        <div className="ham">
          <NavLink to={"/listing"}>
            <button id="btn1">List Your Home</button>
          </NavLink>
          <button
            id="btn2"
            onClick={() => {
              setVisible((prev) => !prev);
            }}
          >
            <GiHamburgerMenu id="svg1" /> <CgProfile id="svg2" />
          </button>
        </div>
      </div>
      <div className="nav2">
        <div className={`svg11 ${selectedCategory === 'Trending' ? 'active' : ''}`} onClick={() => handleCategoryClick("Trending")}>
          <MdOutlineWhatshot />
          <h3>Trending</h3>
        </div>

        <div className={`svg11 ${selectedCategory === 'Houses' ? 'active' : ''}`} onClick={() => handleCategoryClick("Houses")}>
          <GiFamilyHouse />
          <h3>Houses</h3>
        </div>
        <div className={`svg11 ${selectedCategory === 'Rooms' ? 'active' : ''}`} onClick={() => handleCategoryClick("Rooms")}>
          <MdBedroomParent />
          <h3>Rooms</h3>
        </div>
        <div className={`svg11 ${selectedCategory === 'Farm House' ? 'active' : ''}`} onClick={() => handleCategoryClick("Farm House")}>
          <PiFarm />
          <h3>Farm House</h3>
        </div>

        <div className={`svg11 ${selectedCategory === 'Tent Houses' ? 'active' : ''}`} onClick={() => handleCategoryClick("Tent Houses")}>
          <LuTentTree />
          <h3>Tent Houses</h3>
        </div>
        <div className={`svg11 ${selectedCategory === 'Cabins' ? 'active' : ''}`} onClick={() => handleCategoryClick("Cabins")}>
          <GiWoodCabin />
          <h3>Cabins</h3>
        </div>
        <div className={`svg11 ${selectedCategory === 'Shops' ? 'active' : ''}`} onClick={() => handleCategoryClick("Shops")}>
          <SiHomeassistantcommunitystore />
          <h3>Shops</h3>
        </div>
        <div className={`svg11 ${selectedCategory === 'Forest Houses' ? 'active' : ''}`} onClick={() => handleCategoryClick("Forest Houses")}>
          <FaTreeCity />
          <h3>Forest Houses</h3>
        </div>
      </div>
    </div>
  );
}

export default Nav;

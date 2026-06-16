import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <div className="header-container">
    <div className="header-logo-avtar">
      <div className="logo-home">
        <Link to="/" className="link">
          <img
            src="https://i.postimg.cc/8z16zdMX/Group-7399-(2).png"
            className="head-logo"
            alt="header-logo"
          />
        </Link>

        <Link to="/" className="link">
          <p className="home-header">Home</p>
        </Link>

        <Link to="/popularpage" className="link">
          <p className="home-header">Popular</p>
        </Link>
      </div>
      <div className="icon-profile">
        <img
          src="https://i.postimg.cc/y8d8GLF0/search-1.png"
          alt="search-icon"
          className="search-icon"
        />
        <img
          src="https://i.postimg.cc/K8RmfR2D/Avatar-(1).png"
          alt="avatar-icon"
        />
      </div>
    </div>
  </div>
)

export default Header

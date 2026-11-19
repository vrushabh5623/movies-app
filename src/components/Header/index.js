import {Component} from 'react'
import {Link} from 'react-router-dom'
import {IoSearch} from 'react-icons/io5'
import './index.css'

class Header extends Component {
  state = {
    showBox: false,
  }

  onClickIcon = () => {
    this.setState(preveState => ({
      showBox: !preveState.showBox,
    }))
  }

  onSerachChange = event => {
    const {searchInput} = this.props
    if (event.key === 'Enter') {
      searchInput(event.target.value)
    }
  }

  render() {
    const {showBox} = this.state
    return (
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
            {showBox && (
              <div className="input-container">
                <input
                  type="search"
                  className="search-input"
                  onKeyDown={this.onSerachChange}
                />
              </div>
            )}
            <Link to="/search" className="link">
              <div>
                <IoSearch className="search-icon" onClick={this.onClickIcon} />
              </div>
            </Link>

            <img
              src="https://i.postimg.cc/K8RmfR2D/Avatar-(1).png"
              alt="avatar-icon"
            />
          </div>
        </div>
      </div>
    )
  }
}
export default Header

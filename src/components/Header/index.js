import Cookies from 'js-cookie'
import { FaHome, FaBriefcase, FaSignOutAlt } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        {/* ✅ Website logo */}
        <Link to="/" className="nav-logo-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>

        {/* ✅ Desktop menu */}
        <ul className="nav-menu-desktop">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/jobs" className="nav-link">
              Jobs
            </Link>
          </li>
        </ul>

        <button type="button" className="logout-btn" onClick={onClickLogout}>
          Logout
        </button>

        {/* ✅ Mobile menu */}
        <ul className="nav-menu-mobile">
          <li>
            <Link to="/" className="nav-icon-link">
              <FaHome className="nav-icon" />
            </Link>
          </li>
          <li>
            <Link to="/jobs" className="nav-icon-link">
              <FaBriefcase className="nav-icon" />
            </Link>
          </li>
          <li>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onClickLogout}
              data-testid="logoutButton"
            >
              <FaSignOutAlt className="nav-icon" />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Header

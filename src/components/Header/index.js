import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

import {IoMdHome, IoIosLogOut} from 'react-icons/io'

import {IoBagHandle} from 'react-icons/io5'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }
  return (
    <>
      <nav className="nav-lg-container">
        <ul className="list-container">
          <li>
            <Link to="/">
              <img
                src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
                alt="website logo"
                className="nav-img"
              />
            </Link>
          </li>
          <div className="list">
            <Link to="/">
              <li className="list-element">Home</li>
            </Link>
            <Link to="/jobs">
              <li className="list-element">jobs</li>
            </Link>
          </div>
        </ul>
        <button type="button" className="nav-btn" onClick={onClickLogout}>
          Logout
        </button>
      </nav>
      <nav className="nav-sm-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="nav-img"
        />
        <div className="list-container">
          <Link to="/">
            <IoMdHome className="icon" />
          </Link>
          <Link to="/jobs">
            <IoBagHandle className="icon" />
          </Link>
          <button type="button" className="nav-btn" onClick={onClickLogout}>
            <IoIosLogOut className="btn-icon" />
          </button>
        </div>
      </nav>
    </>
  )
}
export default withRouter(Header)

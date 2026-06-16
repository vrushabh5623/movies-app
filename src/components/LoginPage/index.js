import {Component} from 'react'
import Cookies from 'js-cookie'
import './index.css'

class LoginPage extends Component {
  state = {
    username: '',
    password: '',
    showerrMsg: false,
    errorMsg: '',
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
    const {username, password} = this.state
    localStorage.setItem('username', username)
    localStorage.setItem('password', password)
  }

  onSubmitFailure = errorMsg => {
    this.setState({showerrMsg: true, errorMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onChangeuser = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  renderusername = () => {
    const {username} = this.state
    return (
      <div>
        <label className="username-label" htmlFor="username">
          Username
        </label>
        <br />
        <input
          className="user-input"
          id="username"
          type="text"
          value={username}
          onChange={this.onChangeuser}
        />
      </div>
    )
  }

  renderpassword = () => {
    const {password} = this.state
    return (
      <div>
        <label className="username-label" htmlFor="password">
          Password
        </label>
        <br />
        <input
          className="user-input-pass"
          id="password"
          type="password"
          value={password}
          onChange={this.onChangePassword}
        />
      </div>
    )
  }

  render() {
    const {showerrMsg, errorMsg} = this.state
    return (
      <div className="login-bg-main-conatiner">
        <img
          src="https://i.postimg.cc/wjgZwcv3/Group-7399-(1).png"
          alt="logo"
          className="logo"
        />
        <div className="form-main-div">
          <div className="form-div">
            <form className="form-class" onSubmit={this.onSubmitForm}>
              <div className="login-div">
                <h3 className="login-head">Login</h3>
              </div>
              <div>{this.renderusername()}</div>
              <div>{this.renderpassword()}</div>
              {showerrMsg ? <p className="err-para">{errorMsg}</p> : ''}
              <div>
                <button className="submit-btn" type="submit">
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default LoginPage

import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'

import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inPorgress: 'IN_PROGRESS',
  failure: 'FAILURE',
}
class PopularPage extends Component {
  state = {
    apiStatus: apiStatusConstant.initial,
    popularDatalist: [],
  }

  componentDidMount = () => {
    this.getPopularData()
  }

  getPopularData = async () => {
    this.setState({apiStatus: apiStatusConstant.inPorgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/popular-movies'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()
    // console.log(response)
    if (response.ok === true) {
      const updateData = data.results.map(eachItem => ({
        backdroppath: eachItem.backdrop_path,
        title: eachItem.title,
        id: eachItem.id,
        posterpath: eachItem.poster_path,
      }))
      this.setState({
        apiStatus: apiStatusConstant.success,
        popularDatalist: updateData,
      })
    }
    if (response.status === 400) {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  // renderSuccessView = () => (

  //   <div>
  //     <img
  //       src="https://i.postimg.cc/Jh8Sp3tX/121aaee0c788d6b6e5600d64de1306854d847096.png"
  //       alt="popular-img"
  //       className="popular-img"
  //     />
  //   </div>
  // )

  renderSuccessView = () => {
    const {popularDatalist} = this.state
    return (
      <div className="popular-all-img">
        {popularDatalist.map(eachItem => (
          <Link to={`/movies/${eachItem.id}`} key={eachItem.id} target="blank">
            <div key={eachItem.id}>
              <img
                src={eachItem.backdroppath}
                alt="popular-img"
                className="popular-img"
              />
            </div>
          </Link>
        ))}
      </div>
    )
  }

  renderPopularMovie = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstant.success:
        return this.renderSuccessView()
      case apiStatusConstant.inPorgress:
        return <p>in progress</p>
      case apiStatusConstant.failure:
        return <p>failure</p>
      default:
        return null
    }
  }

  render() {
    return (
      <div className="popular-bg">
        <Header />
        <div className="pupular-main-container">
          {this.renderPopularMovie()}
        </div>
        <Footer />
      </div>
    )
  }
}

export default PopularPage

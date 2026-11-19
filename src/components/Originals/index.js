import {Component} from 'react'
import {Link} from 'react-router-dom'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import './index.css'

const settings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
  initialSlide: 0,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
}

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN_PROGRESS',
  failure: 'FAILURE',
}

class Originals extends Component {
  state = {
    apiStatus: apiStatusConstant.initial,
    originalDataList: [],
  }

  componentDidMount = () => {
    this.renderOriginals()
  }

  renderOriginals = async () => {
    this.setState({apiStatus: apiStatusConstant.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/movies-app/originals'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      const updateData = data.results.map(eachItem => ({
        backdroppath: eachItem.backdrop_path,
        id: eachItem.id,
        overview: eachItem.overview,
        posterpath: eachItem.poster_path,
        title: eachItem.title,
      }))
      this.setState({
        originalDataList: updateData,
        apiStatus: apiStatusConstant.success,
      })
    }
    if (response.status === 401) {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="trending-failure-container">
      <img
        src="https://i.postimg.cc/85ZFqz1b/alert-triangle.png"
        className="trending-failure"
        alt="failure-view-img"
      />
      <p>Something went wrong. Please try again</p>
      <button className="failure-view-btn" type="button">
        Try Again
      </button>
    </div>
  )

  renderSuccesView = () => {
    const {originalDataList} = this.state
    return (
      <div className="slider-container">
        <Slider {...settings}>
          {originalDataList.map(item => (
            <Link to={`/movies/${item.id}`} key={item.id} target="blank">
              <div key={item.id} className="slider-item">
                <img
                  src={item.backdroppath}
                  alt={item.title}
                  className="slider-poster"
                />
              </div>
            </Link>
          ))}
        </Slider>
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstant.inProgress:
        return this.renderLoading()
      case apiStatusConstant.failure:
        return this.renderFailure()
      case apiStatusConstant.success:
        return this.renderSuccesView()
      default:
        return null
    }
  }
}

export default Originals

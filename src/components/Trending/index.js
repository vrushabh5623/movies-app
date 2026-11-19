import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import Loader from 'react-loader-spinner'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import './index.css'

const settings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 4,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
}

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Trending extends Component {
  state = {
    trendingNowDatalist: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.trendingNowData()
  }

  trendingNowData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(
      'https://apis.ccbp.in/movies-app/trending-movies',
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      },
    )
    // console.log(response)

    const data = await response.json()
    if (response.ok) {
      const updatedData = data.results.map(item => ({
        id: item.id,
        title: item.title,
        backdropPath: item.backdrop_path,
      }))

      this.setState({
        trendingNowDatalist: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    }
    if (response.status === 401) {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderSuccessView = () => {
    const {trendingNowDatalist} = this.state
    return (
      <div className="slider-container">
        <Slider {...settings}>
          {trendingNowDatalist.map(item => (
            <Link to={`/movies/${item.id}`} key={item.id} target="blank">
              <div key={item.id} className="slider-item">
                <img
                  src={item.backdropPath}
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

  renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="TailSpin" color="#D81F26" height={50} width={50} />
    </div>
  )

  renderTrendingNowFailureView = () => (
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

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()

      case apiStatusConstants.inProgress:
        return this.renderLoading()

      case apiStatusConstants.failure:
        return this.renderTrendingNowFailureView()

      default:
        return null
    }
  }
}

export default Trending

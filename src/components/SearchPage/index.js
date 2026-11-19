import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../Header'
import Footer from '../Footer'
import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class SearchPage extends Component {
  state = {
    apiStatus: apiStatusConstant.initial,
    searchlist: [],
  }

  componentDidMount = () => {
    this.getSearchData()
  }

  getSearchData = async () => {
    const {searchInput} = this.state
    // console.log(searchInput)
    this.setState({
      apiStatus: apiStatusConstant.inProgress,
    })
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      const updateSearchlist = data.results.map(eachItem => ({
        id: eachItem.id,
        title: eachItem.title,
        backdroppath: eachItem.backdrop_path,
        posterpath: eachItem.poster_path,
      }))

      this.setState({
        apiStatus: apiStatusConstant.success,
        searchlist: updateSearchlist,
      })
    }
    if (response.status === 400) {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  searchInput = text => {
    this.setState({searchInput: text}, this.getSearchData)
  }

  renderSuccessResult = () => {
    const {searchlist} = this.state
    return (
      <div className="popular-all-img">
        {searchlist.map(eachItem => (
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

  renderSuccessView = () => {
    const {searchlist} = this.state
    return (
      <div>
        {searchlist.length <= 0 ? (
          <div className="search-head-div">
            <p>Search the movie,by clicking on the search Icon</p>
          </div>
        ) : (
          this.renderSuccessResult()
        )}
      </div>
    )
  }

  onRenderSearchPagae = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstant.success:
        return this.renderSuccessView()
      case apiStatusConstant.failure:
        return <p className="bg-search">failure</p>
      case apiStatusConstant.inProgress:
        return <p className="bg-search">progress</p>
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <div className="search-bg-container">
          <Header searchInput={this.searchInput} />
          {this.onRenderSearchPagae()}
          <Footer />
        </div>
      </>
    )
  }
}

export default SearchPage

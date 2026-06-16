import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import MovieDetailsBanner from '../MovieDetailsBanner'
import Footer from '../Footer'

import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class MovieDetails extends Component {
  state = {
    apiStatus: apiStatusConstant.initial,
    moviewDetailslist: [],
    generslist: [],
    similarmovieslist: [],
    languagelist: [],
  }

  componentDidMount = () => {
    this.getMoviesDetails()
  }

  getMoviesDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstant.inProgress,
    })
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/movies-app/movies/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      const moviesUpdate = [data.movie_details].map(eachItem => ({
        adult: eachItem.adult,
        backdroppath: eachItem.backdrop_path,
        budget: eachItem.budget,
        id: eachItem.id,
        overview: eachItem.overview,
        posterpath: eachItem.poster_path,
        releasedate: eachItem.release_date,
        runtime: eachItem.runtime,
        title: eachItem.title,
        voteaverage: eachItem.vote_average,
        votecount: eachItem.vote_count,
      }))

      const generUpdate = data.movie_details.genres.map(eachItem => ({
        id: eachItem.id,
        name: eachItem.name,
      }))

      const similarMovieUpdate = data.movie_details.similar_movies.map(
        eachItem => ({
          backdroppath: eachItem.backdrop_path,
          id: eachItem.id,
          posterpath: eachItem.poster_path,
          title: eachItem.title,
        }),
      )

      const languageUpdate = data.movie_details.spoken_languages.map(
        eachItem => ({
          id: eachItem.id,
          englishname: eachItem.english_name,
        }),
      )
      this.setState({
        moviewDetailslist: moviesUpdate,
        generslist: generUpdate,
        similarmovieslist: similarMovieUpdate,
        languagelist: languageUpdate,
        apiStatus: apiStatusConstant.success,
      })
    }
    if (response.status === 400) {
      this.setState({
        apiStatus: apiStatusConstant.failure,
      })
    }
  }

  renderSuccessVeiew = () => {
    const {
      moviewDetailslist,
      generslist,
      languagelist,
      similarmovieslist,
    } = this.state

    return (
      <>
        <div>
          {moviewDetailslist.map(eachItem => (
            <MovieDetailsBanner movieDetails={eachItem} key={eachItem.id} />
          ))}
        </div>
        <div className="gener-container">
          <div className="gener-audio-container">
            <div>
              <h1 className="gener-head">Geners</h1>
              <div>
                {generslist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="gener-head">Audio Available</h1>
              <div>
                {languagelist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.englishname}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="gener-head">Rating Count</h1>
              <div>
                {moviewDetailslist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.votecount}</p>
                  </div>
                ))}
              </div>
              <h1 className="gener-head">Rating Average</h1>
              <div>
                {moviewDetailslist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.voteaverage}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h1 className="gener-head">Budget</h1>
              <div>
                {moviewDetailslist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.budget}</p>
                  </div>
                ))}
              </div>
              <h1 className="gener-head">Release Date</h1>
              <div>
                {moviewDetailslist.map(eachItem => (
                  <div key={eachItem.id}>
                    <p className="gener-para">{eachItem.releasedate}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h1 className="trend-head">More like this</h1>
            <div className="popular-all-img ">
              {similarmovieslist.map(eachItem => (
                <Link
                  to={`/movies/${eachItem.id}`}
                  key={eachItem.id}
                  target="blank"
                >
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
          </div>
          <Footer />
        </div>
      </>
    )
  }

  renderMovieDetatilsView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstant.success:
        return this.renderSuccessVeiew()
      case apiStatusConstant.failure:
        return <p className="bg-para">Failure</p>
      case apiStatusConstant.inProgress:
        return <p className="bg-para">In- Progress</p>
      default:
        return null
    }
  }

  render() {
    return <div className="detaiil-bg">{this.renderMovieDetatilsView()}</div>
  }
}

export default MovieDetails

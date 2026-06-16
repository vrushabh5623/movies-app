import Header from '../Header'
import './index.css'

const MoviesDetailsBanner = props => {
  const {movieDetails} = props
  const {
    title,
    adult,
    runtime,
    releasedate,
    overview,
    posterpath,
  } = movieDetails

  const hour = Math.floor(runtime / 60)
  const minute = runtime % 60
  const date = new Date(releasedate)
  const year = date.getFullYear()
  return (
    <>
      <div
        style={{
          background: `linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(24, 24, 24, 0.546875) 
          38.26%, #181818 92.82%, #181818 98.68%, #181818 108.61%),url(${posterpath})`,
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          minHeight: '510px',
          backgroundPosition: 'center center',
          paddingBottom: '50px',
        }}
      >
        <Header />
        <div className="bg-test-color">
          <p className="detail-title">{title}</p>
          <div className="detail-flex-time">
            <p className="detail-time">{`${hour}h ${minute}m`}</p>
            <p className="detail-time">{adult ? 'A' : 'U/A'}</p>
            <p className="detail-release">{year}</p>
          </div>
          <p className="detail-overview">{overview}</p>
          <button className="play-btn" type="button">
            Play
          </button>
        </div>
      </div>
    </>
  )
}

export default MoviesDetailsBanner

import Header from '../Header'
import Trending from '../Trending'
import Originals from '../Originals'
import Footer from '../Footer'
import './index.css'

const MovieHomePage = () => (
  <>
    <div className="home-banner-bg">
      <Header />
      <div className="super-man-header">
        <h1 className="super-man-head">Super Man</h1>
        <p className="super-man-para">
          Superman is a fictional superhero who first
          <br /> appeared in American comic books published by
          <br /> DC Comics.
        </p>
        <button className="play-btn" type="button">
          Play
        </button>
      </div>
    </div>
    <div className="trending-div">
      <h1 className="trend-head">Trending Now</h1>
      <Trending />
      <h1 className="trend-head">Originals</h1>
      <Originals />
      <Footer />
    </div>
  </>
)

export default MovieHomePage

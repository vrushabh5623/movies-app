import {Route, Switch} from 'react-router-dom'
import LoginPage from './components/LoginPage'
import MovieHomePage from './components/MovieHomePage'
import Header from './components/Header'
import Trending from './components/Trending'
import PopularPage from './components/PopularPage'
import MovieDetails from './components/MovieDetails'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={MovieHomePage} />
    <Route exact path="/login" component={LoginPage} />
    <Route exact path="/header" component={Header} />
    <Route exact path="/trending" component={Trending} />
    <Route exact path="/popularpage" component={PopularPage} />
    <Route exact path="/movies/:id" component={MovieDetails} />
  </Switch>
)

export default App

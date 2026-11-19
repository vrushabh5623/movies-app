import {Route, Switch} from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './components/LoginPage'
import MovieHomePage from './components/MovieHomePage'
import Header from './components/Header'
import Trending from './components/Trending'
import PopularPage from './components/PopularPage'
import MovieDetails from './components/MovieDetails'
import SearchPage from './components/SearchPage'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/login" component={LoginPage} />
    <Route exact path="/search" component={SearchPage} />
    <ProtectedRoute exact path="/" component={MovieHomePage} />
    <ProtectedRoute exact path="/header" component={Header} />
    <ProtectedRoute exact path="/trending" component={Trending} />
    <ProtectedRoute exact path="/popularpage" component={PopularPage} />
    <ProtectedRoute exact path="/movies/:id" component={MovieDetails} />
  </Switch>
)

export default App

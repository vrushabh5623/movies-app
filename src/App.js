import {Route, Switch} from 'react-router-dom'
import LoginPage from './components/LoginPage'
import MovieHomePage from './components/MovieHomePage'
import Header from './components/Header'
import Trending from './components/Trending'

import './App.css'

const App = () => (
  <Switch>
    <Route exact path="/" component={MovieHomePage} />
    <Route exact path="/login" component={LoginPage} />
    <Route exact path="/header" component={Header} />
    <Route exact path="/cor" component={Trending} />
  </Switch>
)

export default App

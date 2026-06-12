import { useState } from 'react'
import Search from './components/Search'
import FoodList from './components/FoodList'
import Nav from './components/Nav'
import './App.css'
import Container from './components/Container'
import InnerContainer from './components/innerContainer'
import FoodDetails from './components/FoodDetails'

function App() {
  const [foodData, setFoodData] = useState([]);
  const [foodId, setFoodId] = useState("658920");
  return (
    <div className="App">
      <Nav />
     <Search foodDAata={foodData} setFoodData={setFoodData} />
     <Container>
      <InnerContainer>
       <FoodList setFoodId={setFoodId} foodData={foodData} />   
      </InnerContainer>
      <InnerContainer>
        <FoodDetails foodId={foodId} />
      </InnerContainer>
     </Container>
    </div>
  )
}

export default App

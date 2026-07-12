import { Joke } from "./Component.jsx"
import jokesData from "./jokesData.js" 
 
 function App() {
 const jokesElements = jokesData.map((joke)=>{
  return <Joke setup={joke.setup} punchline={joke.punchline}/>
 })

  return (
    <main>
      {jokesElements}
    </main>
  )
}

export default App
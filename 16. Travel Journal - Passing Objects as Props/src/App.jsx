import { Header } from "./Components/Header.jsx"
import { Entry } from "./Components/Entry.jsx"
import { Fragment } from "react"
import data from "./data.js"

function App() {
  const destinationElements = data.map((entry)=> {
    return < Entry 
        key = {entry.id}
        entry = {entry}
    />
  })
  return (
    <Fragment>
      <Header />
      <main className="container">
        {destinationElements}
      </main>
      
    </Fragment>
    
  )
}

export default App

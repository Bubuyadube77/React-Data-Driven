import { Header } from "./Components/Header.jsx"
import { Entry } from "./Components/Entry.jsx"
import { Fragment } from "react"
import data from "./data.js"

function App() {
  const destinationElements = data.map((item)=> {
    return < Entry 
        key = {item.id}
        img = {item.img}
        title = {item.title}
        country = {item.country}
        googleMapsLink = {item.googleMapsLink}
        dates = {item.dates}
        text = {item.text}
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

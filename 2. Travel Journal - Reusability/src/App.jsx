import { Header } from "./Components/Header.jsx"
import { Entry } from "./Components/Entry.jsx"
import { Fragment } from "react"

function App() {
  return (
    <Fragment>
      <Header />
      <main className="container">
        <Entry />
      </main>
      
    </Fragment>
    
  )
}

export default App

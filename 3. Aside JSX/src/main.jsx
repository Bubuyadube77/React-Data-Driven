import ReactDOM from 'react-dom/client';

function App() {
  const firstName = "Joe"
  const lastName = "Schmoe"
  const time = new Date().getHours()
  let timeOfDay = ""

  if (time < 12) {
    timeOfDay = "morning"
  }
  else if (time > 12 && time < 18) {
    timeOfDay = "afternoon"
  }
  else if (time < 21) {
    timeOfDay = "evening"
  }
  else {
    timeOfDay = "night"
  }
  
  /**
   * Challenge: finish off the h1 below so it says "Hello Joe Schmoe"
   */
  
  return (
    <>
      <h1>Hello {firstName} {lastName}</h1>
      <h1>It is curently about {time}</h1>
      <h1>Good {timeOfDay}</h1>

    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
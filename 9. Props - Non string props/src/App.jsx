import { Joke } from "./Component.jsx" 

function App() {
    return (
        <div className="contacts">
            <Joke 
              setup = "I got my daughter a fridge for her birthday"
              punchline = "I can't wait to see her face light up when she opens it"
              upVote = {10}
              isPun = {true}  
            />
            <Joke 
              setup = "How did the hacker escape the police?"
              punchline = "He just ransomware!" 
              upVote = {15}
              isPun = {true} 
            />
            <Joke 
              setup = "Why don't pirates travel on mountain roads?"
              punchline = "Scurvy"
              upVote = {5}
              isPun = {false} 
            />
            <Joke 
              setup = "Why do bees stay in the hive in the winter?"
              punchline = "Swarm."
              upVote = {20}
              isPun = {false} 
            />
        </div>       
    )
}

export default App
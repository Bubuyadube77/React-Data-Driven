export function Joke(props) {
    return (
        <article>
                <h2>Setup: {props.setup}</h2>
                <h3>Punchline: {props.punchline}</h3>
                <p>Votes: {props.upVote}</p>  
                <hr />   
        </article>
    )
    
} 


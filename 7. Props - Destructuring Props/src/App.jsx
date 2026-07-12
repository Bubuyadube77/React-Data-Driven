import { Contact } from "./Component.jsx" 

function App() {
    return (
        <div className="contacts">
            <Contact 
                img = "/src/images/mr-whiskerson.png"
                name = "Mr. Whiskerson"
                phone = "(212) 555-1234"
                email = "mr.whiskaz@catnap.meow"
            />
            <Contact 
                img = "/src/images/felix.png"
                name = "Mr. Felix"
                phone = "(212) 555-4567"
                email = "felixthecat@hotmail"
            />
            <Contact 
                img = "/src/images/pumpkin.png"
                name = "Mr. Pumpkin"
                phone = "(0800) CAT KING"
                email = "pumpkin@scrimba.com"
            />
            <Contact 
                img = "/src/images/fluffykins.png"
                name = "Mr. Fluffykins"
                phone = "(212) 555-2345"
                email = "fluff@me.com"
            />
        </div>       
    )
}

export default App
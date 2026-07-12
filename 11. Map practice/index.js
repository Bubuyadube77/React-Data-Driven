//Challenge 1

const nums = [1, 2, 3, 4, 5]

const squares = nums.map( function(num) {
    return num * num
})

console.log(squares)


//Challenge 2

const names = ["alice", "bob", "charlie", "danielle"]
const capitalize = names.map((name)=> {
    return name[0].toUpperCase() + name.slice(1)
}) 

console.log(capitalize)


//Challenge 3

const pokemon = ["Bulbasaur", "Charmander", "Squirtle"]
const paragraphs = pokemon.map((item)=> {
    return `<p>${item}</p>`
})

console.log(paragraphs)
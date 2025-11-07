function upperCase(word){
    return word.toUpperCase()
}

function lowerCase(word){
    return word.toLowerCase()
}

function capitalize(word){
    return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase()
}

module.exports = {upperCase, lowerCase, capitalize}
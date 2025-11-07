const add = (...operands) => {
    let sum = 0
    operands.map((value) => {
        sum += value
    })
    return sum;
}

const sub = (...operands) => {
    let diff = operands[0]
    for(let i = 1; i < operands.length; i++){
        diff -= operands[i]
    }
    return diff;
}

const multiply = (...operands) => {
    let product = 1
    operands.map((value) => {
        product *= value
    })
    return product;
}

const divide = (...operands) => {
    let division = operands[0]
    for(let i = 1; i < operands.length; i++){
        division /= operands[i]
    }
    return division;
}

module.exports = {add, sub, multiply, divide}
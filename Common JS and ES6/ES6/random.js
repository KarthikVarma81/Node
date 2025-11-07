const generateRandomNumber = () => {
    return Math.random() * 10
}

export const isEven = (num) => {
    return num % 2 == 0 ? "Even" : "Odd"
}

export default generateRandomNumber
const price = Number(prompt('Введите сумму (в руб)'))
const range = prompt('Введите период (month, week или day)')

const formattedPrice = price.toLocaleString('ru-RU', {style: 'currency', currency:"RUB"})
const output = `${formattedPrice} в ${range}`
console.log(output)
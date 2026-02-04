const arr = ['Aplle', 'Birne','Bob']

const sortted = [...arr].sort((a,b) => a.localeCompare(b))
console.log(sortted)
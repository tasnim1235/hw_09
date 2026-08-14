
const elements = document.getElementById("container")

function getElement() {
    const count =elements.querySelectorAll("*")

    return count.length
}

console.log(getElement());


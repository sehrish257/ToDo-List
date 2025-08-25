let button = document.getElementById("btn")
let button2 = document.getElementById("btn2")
let input = document.getElementById("inputField")
let list = document.getElementById("unorderList")

let savedList = JSON.parse(localStorage.getItem("mylist")) || []

savedList.forEach(function (listItem) {
  let item = document.createElement("li")
  item.textContent = listItem
  list.appendChild(item)
})

button.addEventListener("click", function () {
  if (input.value == "") {
    alert("enter input")
  }
  else {
    let item = document.createElement("li")
    item.textContent = input.value
    list.appendChild(item)

    savedList.push(input.value)
    localStorage.setItem("mylist", JSON.stringify(savedList))
  }

  input.value = ""
})

button2.addEventListener("click", function () {
  localStorage.removeItem("mylist")
  savedList = []
  list.innerHTML = ""
})








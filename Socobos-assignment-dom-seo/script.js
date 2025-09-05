const hobbyItems = [
  "🎮 The Witcher 3",
  "🎮 Valorant",
  "🎮 Minecraft",
  "🎮 Elden Ring",
  "🎬 Inception",
  "🎬 Interstellar",
  "🎬 Avengers: Endgame",
  "🎬 The Dark Knight"
]

const funFacts = [
  "🎮 The first video game ever made was Pong in 1972.",
  "🎬 The longest movie ever made is over 85 hours long!",
  "🎮 Minecraft is the best-selling game of all time.",
  "🎬 The movie Inception took 10 years to write.",
  "🎮 Esports is now a billion-dollar industry."
]

const defaultParagraph = "I love playing games and watching movies during my free time."
const defaultList = ["Gaming is fun", "Movies are relaxing"]

function changeText() {
  document.getElementById("my-paragraph").innerText =
    "Now the text has been updated! Gaming and movies are my favorite way to relax!"
}

function addListItem() {
  let ul = document.getElementById("my-list")
  let li = document.createElement("li")
  li.innerText = hobbyItems[Math.floor(Math.random() * hobbyItems.length)]
  ul.appendChild(li)
  updateCounter()
}

function removeElement() {
  let ul = document.getElementById("my-list")
  if (ul.lastElementChild) {
    ul.removeChild(ul.lastElementChild)
    updateCounter()
  }
}

function clearList() {
  document.getElementById("my-list").innerHTML = ""
  updateCounter()
}

function resetPage() {
  document.getElementById("my-paragraph").innerText = defaultParagraph
  let ul = document.getElementById("my-list")
  ul.innerHTML = ""
  defaultList.forEach(item => {
    let li = document.createElement("li")
    li.innerText = item
    ul.appendChild(li)
  })
  updateCounter()
  document.getElementById("fun-fact").innerText = ""
  document.getElementById("searchBox").value = ""
}

function searchItem() {
  let searchText = document.getElementById("searchBox").value.toLowerCase()
  let items = document.querySelectorAll("#my-list li")
  items.forEach(li => {
    li.classList.remove("highlight")
    if (li.innerText.toLowerCase().includes(searchText) && searchText !== "") {
      li.classList.add("highlight")
    }
  })
}

function showFact() {
  document.getElementById("fun-fact").innerText =
    funFacts[Math.floor(Math.random() * funFacts.length)]
}

function updateCounter() {
  document.getElementById("counter").innerText =
    document.querySelectorAll("#my-list li").length
}

function toggleTheme() {
  document.body.classList.toggle("light-mode")
}

let topBtn = document.getElementById("topBtn")
window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block"
  } else {
    topBtn.style.display = "none"
  }
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" })
}

document.getElementById("year").innerText = new Date().getFullYear()

// Contact Form Handler
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault()
  let name = document.getElementById("nameInput").value.trim()
  let message = document.getElementById("messageInput").value.trim()
  if (name && message) {
    document.getElementById("response").innerText =
      `✅ Thanks ${name}, I received your message: "${message}"`
    document.getElementById("contactForm").reset()
  } else {
    document.getElementById("response").innerText =
      "⚠️ Please fill in both fields."
  }
})

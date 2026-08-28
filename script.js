// const savedColor = localStorage.getItem("color")
// const btn = document.getElementById("btn")
// const container = document.getElementById("container")
// const body = document.querySelector("body")

// let isDark = false

// if (savedColor === "true") {
//     body.classList.add("dark-mode")
//     btn.classList.add("dark-mode")
//     container.classList.add("dark-mode")
//     btn.textContent = "dark"
//     isDark = true
// }

// btn.addEventListener("click", () => {
//     const nowDark = body.classList.toggle("dark-mode")
//     btn.classList.toggle("dark-mode")
//     container.classList.toggle("dark-mode")

//     isDark = nowDark
//     btn.textContent = isDark ? "dark" : "light"

//     localStorage.setItem("color", isDark)
// })
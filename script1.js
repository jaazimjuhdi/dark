const savedColor = localStorage.getItem("color")
const body = document.querySelector("body")
const container = document.getElementById("container")
const btn = document.getElementById("btn")

let isDark = false

if (savedColor === "true") {
    body.classList.add("dark-mode")
    container.classList.add("dark-mode")
    btn.classList.add("dark-mode")
    btn.textContent = "dark"
    isDark = true
}

btn.addEventListener("click", () => {
    const nowDark = body.classList.toggle("dark-mode")
    container.classList.toggle("dark-mode")
    btn.classList.toggle("dark-mode")
    btn.textContent = nowDark ? "dark" : "light"
    nowDark = isDark
    localStorage.setItem("color", nowDark)
})
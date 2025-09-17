const menu = document.getElementById("menu")
const hamBtn = document.getElementById("ham-btn")
const closeBtn = document.getElementById("close-btn")

hamBtn.addEventListener("click", ()=>{
    menu.classList.toggle("-translate-x-full")
})

closeBtn.addEventListener("click", ()=>{
        menu.classList.toggle("-translate-x-full")

})

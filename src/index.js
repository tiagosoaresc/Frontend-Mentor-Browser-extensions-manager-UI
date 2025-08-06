// Dark and light theme
const mainTag = document.getElementsByTagName("main")[0];
const themeBtn = document.getElementsByClassName("theme")[0];
const sunIcon = document.getElementsByClassName("sun")[0];
const moonIcon = document.getElementsByClassName("moon")[0];

themeBtn.addEventListener("click", themeChange)

function themeChange(){
    if(mainTag.classList.contains("light")){
        mainTag.classList.remove("light")
        sunIcon.classList.remove("hide")
        moonIcon.classList.add("hide")
    }else{
        mainTag.classList.add("light")
        sunIcon.classList.add("hide")
        moonIcon.classList.remove("hide")
    }
}

// Remove
const removeBtn = document.querySelectorAll(".remove-button")

removeBtn.forEach(rmv=>{
    rmv.addEventListener("click",()=>{
        const extensionContainer = rmv.closest(".apps-container");
        extensionContainer.classList.add("removed")
    })
})

// Ball slide
const switchBtns = document.querySelectorAll(".switch")

switchBtns.forEach(btn =>{
    btn.addEventListener("click", () => {
        // Make the ball slide
        const ball = btn.querySelector(".ball");
        ball.classList.toggle("slide");

        // Chance back-ground color of switch
        btn.classList.toggle("active");

        // Adding class active on apps-container to filter it
        const extensionContainer = btn.closest(".apps-container");
        if (btn.classList.contains("active")) {
            extensionContainer.classList.add("active");
        } else {
            extensionContainer.classList.remove("active");
        }
    })
})

// Filter color change
const filterBtns = document.querySelectorAll(".filter-button")
const extensions = document.querySelectorAll(".apps-container")

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // reset all btns selected colors
        filterBtns.forEach(btn =>{
            btn.classList.remove("selected-filter")
        })
        // put selected color
        btn.classList.add("selected-filter") 

        // Aplying filter
        const filter = btn.textContent.trim()
        console.log(filter)

        if(filter === "All"){
            extensions.forEach(ext =>{
                ext.classList.remove("hide")
            })
        }else if(filter === "Active"){
           extensions.forEach(ext =>{
            if (ext.classList.contains("active")){
                ext.classList.remove("hide")
            }else{
                ext.classList.add("hide")
            }})
        }else if(filter === "Inactive"){
           extensions.forEach(ext =>{
            if (ext.classList.contains("active")){
                ext.classList.add("hide")
            }else{
                ext.classList.remove("hide")
            }})    
}})  
})










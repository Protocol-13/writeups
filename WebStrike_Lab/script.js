// copy command on click

document.querySelectorAll(".code").forEach(block => {

block.addEventListener("click", () => {

navigator.clipboard.writeText(block.innerText)

block.style.borderColor = "#00ff9c"

setTimeout(()=>{
block.style.borderColor="#222"
},800)

})

})
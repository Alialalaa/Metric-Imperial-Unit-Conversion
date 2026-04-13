let inputEl=document.getElementById("gum")
let metEl=document.getElementById("met")
let litEl=document.getElementById("lit")
let masEl=document.getElementById("mas")


function clcfunc(){
    let x=inputEl.value
    console.log(x)

    let met=x * 3.281
    let met1=x/3.281
    let lit=x* 0.264
    let lit1=x/ 0.264
    let mas=x*2.204
    let mas1=x/2.204


    
    metEl.innerHTML=`<p id="met">${x} meters = ${met} feet | ${x} feet = ${met1} meters</p>`
    litEl.innerHTML=`<p id="lit">${x} liters = ${lit} gallons | ${x} gallons = ${lit1} liters</p>`
    masEl.innerHTML=`<p id="mas">${x} kilos = ${mas} pounds | ${x} pounds = ${mas1} kilos</p>`
}


let img = document.querySelector('img')


let love = document.querySelector('#love')


img.addEventListener('dblclick', function() {
    console.log("hello ")
    love.style.opacity = 1
    love.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)'

    let anit = Math.floor(Math.random()*100)

    setTimeout(() => {
        love.style.transform = `translate(${-anit}%,-300%) scale(1) rotate(60deg)`
    }, 800);


    setTimeout(() => {
        love.style.opacity = 0
    }, 1000);
    setTimeout(() => {
        love.style.transform = `translate(-50%,-50%) scale(0) rotate(-60deg)`
    }, 1200);


})


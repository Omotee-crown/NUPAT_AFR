window.onscroll = function() {scrollFunction()};
onclick = myFunction()
window.addEventListener('scroll', scrollPicFunction)

function scrollFunction() {
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    
    document.querySelector(".nupat-logo-Nupat-Initiatiaves").style.backgroundColor="rgba(0,0,0,0.8";
   
  } else {
    
    document.querySelector(".nupat-logo-Nupat-Initiatiaves").style.backgroundColor="transparent";
    
  }
}

function scrollPicFunction() {
  if (window.pageYOffset > 440) {
    
    document.querySelector(".summer-pix").style.visibility = 'visible'
    document.querySelector(".summer-pix").style.transition = 'visible'
   
  } else {
    
    document.querySelector(".summer-pix").style.visibility = 'hidden'
    
  }
}


const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="bbt"]')
const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))


// let building_1 = document.querySelectorAll('.building-1'),
// building_2 = document.querySelectorAll('.building-2');
// // console.log(building_2)
// building_2.forEach(build =>{
//   build.addEventListener('mouseover', (e)=>{
//     let dBuilding = e.target
//     if (dBuilding.textContent ) {
//       building_1.forEach(buildDisplay =>{
//         buildDisplay.style.display = 'block'
//       })
//     }
//   })
// })

// building_2.addEventListener('mouseover', hoverBuilding);
// function hoverBuilding() {
//   building_1.style.display = 'block'
// }








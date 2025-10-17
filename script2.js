gsap.from("#page1 #box",{
    scale:0,
    delay:1,
    duration:1.5,
    rotate:360
})
// gsap.from("#page2 #box",{
//     scale:0,
//     delay:1,
//     duration:1.5,
//     rotate:360,
//       scrollTrigger:{
//         trigger:"#page2 #box",
//         scroller:"body",
//         markers:true,
//         start:"top 80%",
//         end:"top 30%",
//         scrub:1
//     }
  
  
// })
gsap.to("#page2 h1",{
    transform:"translateX(-100%)",//used to shift the element horizontally
    scrollTrigger:{
        trigger:"#page2 h1",
        scroller:"body",
        markers:true,
       start:"top 0%",
       end:"top -100%",
         scrub:1,
        pin:true
       //if we want to pin we hit the parent

    }
})
// gsap.from("#page2 h1",{
//     opacity:0,
//     duration:1,
//     x:-1000,
//       scrollTrigger:{
//         trigger:"#page2 h1",
//         scroller:"body",
//         markers:true,
//         start:"top 80%",
//         end:"top 30%"
//     }

// })
// gsap.from("#page2 h2",{
//     opacity:0,
    
//     duration:1,
//     x:1000,
//      scrollTrigger:{
//         trigger:"#page2 h2",
//         scroller:"body",
//         markers:true,
//         start:"top 60%",
//         end:"top 20%"

//     }

// })
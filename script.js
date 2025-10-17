gsap.from("#box1",{
    x: 1000,
    duration:2,
    delay:1,
    rotate:360,
    backgroundColor:"blue",
    borderRadius:"50%",
    repeat:-1,//1 for one time and -1 for infinite times
    yoyo:true//for reverse animation
  
})
gsap.from("#box2",{
    x: 1000,
    y: 200,
    duration:2,
    delay:2
})

gsap.from("h1",{
    opacity:0,
    duration:1,
    y: 80,
    stagger:-0.5
})
var tl = gsap.timeline();

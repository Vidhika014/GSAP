var initialPath=`M 10 80 Q 95 10 280 80`
var finalPath=`M 10 80 Q 375 80 750 80`
 var string =document.querySelector("#string")
string.addEventListener("mousemove",(dets)=>{
    path=`M 10 80 Q ${dets.x} ${dets.y} 750 80`,
    //this is a way to 
     gsap.to('svg path',{
        attr:{d:path},
        duration:0.3,
        ease:"power3.out"//to make it smooth..gsap easing is done
     })
     console.log(path)
})
string.addEventListener('mouseleave',()=>{
    gsap.to('svg path',{
        attr:{d:finalPath},
        duration:0.4,
        ease:'elastic.out(1,0.3)'
        

    })
})
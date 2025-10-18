var main = document.querySelector("#main");
var cursor = document.querySelector("#cursor");
var imageDiv=document.querySelector("#image");

window.addEventListener("mousemove",(dets)=>
    {
      
        gsap.to("#cursor",{
            x:dets.x,
            y:dets.y,
            duration:0.5,
        })

    })
    imageDiv.addEventListener("mouseenter",()=>{
        cursor.innerHTML="explore"
        gsap.to('#cursor',{
            scale:4
        })
    })
    //this would create a jitter  effect if we add inner html and the 
    //cursor overlaps with the imageDiv
    //so we use overlay make it transparent make our cursor div on top of everything
    //so it never overlaps with imageDiv
    imageDiv.addEventListener("mouseleave",()=>{
        gsap.to('#cursor',{
         scale:1
        })
    })
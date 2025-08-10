function initLocomotive() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}


function Refresh(){
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'; // or 'auto'
    }}

function LoadingAnimaton(){
    var t1=gsap.timeline();

    t1.from("#page1",{
        opacity:0,
        duration:0.2,
        delay:0.2
        
    })
    t1.from("#page1",{
        transform:"scaleX(0.7) scaleY(0.2)  translateY(70%)",
        borderRadius:"100px",
        duration:2,
        ease:"expo.out"
    })
    t1.from("nav",{
        opacity:0,
        duration:0.3
    })
    t1.from("#page1 h1, #page1 p ,#page1 div",{
        opacity:0,
        duration:0.5,
        stagger:0.2
    })

}


function navAnimation(){
    let nav= document.querySelector("nav");
nav.addEventListener("mouseenter",function(){
    let tl=gsap.timeline();
    tl.to("#nav-bottom",{
        height:"29vh"
    })
    tl.to("nav #nav-center .nav-part2 h5",{
        display:"block",
       
        stagger:{
            amount:0.6
        }
    })

})
nav.addEventListener("mouseleave",function(){
    let tl=gsap.timeline();
     tl.to("nav #nav-center .nav-part2 h5",{
        display:"none"
    })
    tl.to("#nav-bottom",{
        height:"8vh"
    })
   

})
}

function movingImage(){
    var rightElems=document.querySelectorAll(".right-elem");

rightElems.forEach(function(elem){
        elem.addEventListener("mouseenter", function(){
           gsap.to( elem.childNodes[3],{
            opacity:1,
            scale:1
           })
        })
         elem.addEventListener("mouseleave", function(){
           gsap.to( elem.childNodes[3],{
            opacity:0,
            scale:0
           })
        })
        elem.addEventListener("mousemove",function(dets){
            gsap.to(elem.childNodes[3],{
                x:dets.x - elem.getBoundingClientRect().x -35,
                y:dets.y -elem.getBoundingClientRect().y -100
            })
        })
})
}

function page3VideoAnimation(){
    
var page3Center=document.querySelector("#page3 #center-3");
var video=document.querySelector("#page3 video");

page3Center.addEventListener("click",function(){
    video.play()
    gsap.to(video,{
        opacity:1,
        transform:"scaleX(1)  scaleY(1)",
        borderRadius:0,
        transaction:"all ease 0.9s"
    })
})

video.addEventListener("click",function(){
    video.pause()
    gsap.to(video,{
        opacity:0,
        transform:"scaleX(0.7)  scaleY(0)",
        borderRadius:"30px",
        transaction:"all ease 0.9s"
    })
})

}


function page5(){
    let section=document.querySelectorAll(".sec-right");

section.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        elem.childNodes[3].style.opacity=1;
        elem.childNodes[3].play()
    })
    elem.addEventListener("mouseleave",function(){
        elem.childNodes[3].style.opacity=0;
        elem.childNodes[3].load()
    })
})

}


function page7(){
    
gsap.from(" #page7-bottom #btm2 h6",{
    transform:"translateX(0%)",
    duration:0.3,
    stagger:{
        amount:0.5
    },
    scrollTrigger: {
    trigger: "#btm2 ",
    scroller: "#main",
    start: "top 30%",
    end: "top   0%",
    scrub:true
    }
})

gsap.from(" #page7-bottom #btm3 h6",{
    transform:"translateX(0%)",
    stagger:{
        amount:0.5
    },
    scrollTrigger: {
    trigger: "#btm3",
    scroller: "#main",
    start: "top 70%",
    end: "top 0%",
    scrub:true
    }
})
gsap.from(" #page7-bottom #btm4 h6",{
    transform:"translateX(0%)",
    stagger:{
        amount:0.5
    },
    scrollTrigger: {
    trigger: "#btm4",
    scroller: "#main",
    start: "top 70%",
    end: "top 0%",
    scrub:true
    }
})
}

initLocomotive(); // 👈 actually call the function
Refresh();
LoadingAnimaton();
navAnimation();
movingImage();
page3VideoAnimation();
page5();
page7();
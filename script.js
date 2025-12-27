/* ---------- COUNTDOWN ---------- */
const target = new Date("Jan 1, 2026 00:00:00").getTime();

const els = {
    d:document.getElementById("d"),
    h:document.getElementById("h"),
    m:document.getElementById("m"),
    s:document.getElementById("s"),
    dp:document.getElementById("dProg"),
    hp:document.getElementById("hProg"),
    mp:document.getElementById("mProg"),
    sp:document.getElementById("sProg")
};

const total = 440;
const countdown = document.getElementById("countdown");
const celebration = document.getElementById("celebration");
const title = document.querySelector(".countdown-title");
const canvas = document.getElementById("fw");

const timer = setInterval(()=>{
    const now = Date.now();
    let diff = target - now;

    if(diff <= 0){
        clearInterval(timer);
        countdown.style.display="none";
        title.style.display="none";
        celebration.classList.remove("hidden");
        canvas.style.display="block";
        startFireworks();
        dial();
        typeQuote();
        return;
    }

    const d=Math.floor(diff/(1000*60*60*24));
    const h=Math.floor((diff/(1000*60*60))%24);
    const m=Math.floor((diff/(1000*60))%60);
    const s=Math.floor((diff/1000)%60);

    els.d.textContent=d;
    els.h.textContent=h;
    els.m.textContent=m;
    els.s.textContent=s;

    els.sp.style.strokeDashoffset = total - (s/60)*total;
    els.mp.style.strokeDashoffset = total - (m/60)*total;
    els.hp.style.strokeDashoffset = total - (h/24)*total;
    els.dp.style.strokeDashoffset = total - (d/365)*total;
},1000);

/* ---------- DIAL ---------- */
function dial(){
    document.querySelector(".dial-5").animate(
        [{transform:"translateY(0)",opacity:1},{transform:"translateY(-100%)",opacity:0}],
        {duration:1800,fill:"forwards"}
    );
    document.querySelector(".dial-6").animate(
        [{transform:"translateY(0)",opacity:0},{transform:"translateY(-100%)",opacity:1}],
        {duration:1800,fill:"forwards"}
    );
}

/* ---------- TYPEWRITER ---------- */
function typeQuote(){
    const text="May this year be full of love, peace and beautiful moments with family and friends";
    let i=0;
    const q=document.getElementById("quote");
    function t(){
        if(i<text.length){
            q.innerHTML+=text[i++];
            setTimeout(t,40);
        }
    }
    setTimeout(t,1200);
}

/* ---------- FIREWORKS ---------- */
const ctx=canvas.getContext("2d");

function resize(){
    canvas.width=innerWidth;
    canvas.height=innerHeight;
}
resize();
window.addEventListener("resize",resize);

let particles=[];
function fire(){
    const x=Math.random()*canvas.width;
    const y=Math.random()*canvas.height/2;
    const col=`hsl(${Math.random()*360},100%,60%)`;
    for(let i=0;i<80;i++){
        particles.push({x,y,vx:Math.random()*6-3,vy:Math.random()*6-3,a:1,c:col});
    }
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
        p.x+=p.vx;
        p.y+=p.vy;
        p.a-=.01;
        ctx.globalAlpha=p.a;
        ctx.fillStyle=p.c;
        ctx.beginPath();
        ctx.arc(p.x,p.y,2,0,Math.PI*2);
        ctx.fill();
        if(p.a<=0) particles.splice(i,1);
    });
    requestAnimationFrame(draw);
}

function startFireworks(){
    setInterval(fire,900);
    draw();
}

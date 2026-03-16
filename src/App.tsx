import { useState } from "react"

export default function App() {

const [wallet,setWallet] = useState<string | null>(null)

async function connectWallet(){

if(!(window as any).ethereum){
alert("Install MetaMask")
return
}

const accounts = await (window as any).ethereum.request({
method:"eth_requestAccounts"
})

setWallet(accounts[0])

}

const tokenomics = [
{label:"Community",value:"60%",note:"60,000,000 LEV"},
{label:"Founder",value:"15%",note:"15,000,000 LEV"},
{label:"Treasury",value:"15%",note:"15,000,000 LEV"},
{label:"Liquidity",value:"10%",note:"10,000,000 LEV"}
]

return(

<div style={{
background:`
radial-gradient(circle at 25% 20%, rgba(255,255,255,0.08) 0%, transparent 40%),
radial-gradient(circle at 80% 25%, rgba(0,150,110,0.20) 0%, transparent 45%),
radial-gradient(circle at 60% 80%, rgba(214,38,18,0.20) 0%, transparent 45%),
#121212
`,
minHeight:"100vh",
color:"white",
fontFamily:"Arial",
padding:"32px"
}}>

<div style={{maxWidth:"1600px",margin:"0 auto"}}>

{/* HEADER */}

<header style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"16px 0",
borderBottom:"1px solid rgba(255,255,255,0.1)"
}}>

<div>

<div style={{display:"flex",alignItems:"center",gap:"10px"}}>

<div style={{
width:"34px",
height:"34px",
borderRadius:"50%",
background:"rgba(245,184,65,0.15)",
border:"1px solid rgba(245,184,65,0.35)",
display:"flex",
alignItems:"center",
justifyContent:"center",
color:"#F5B841",
fontWeight:700
}}>
L
</div>

<div style={{color:"#F5B841",fontSize:"24px",fontWeight:700}}>
LEV
</div>

</div>

<div style={{color:"#A3A8B8",fontSize:"12px"}}>
Digital Lev
</div>

</div>

<nav style={{display:"flex",gap:"24px",alignItems:"center"}}>

<span style={{color:"#A3A8B8"}}>About</span>
<span style={{color:"#A3A8B8"}}>Tokenomics</span>
<span style={{color:"#A3A8B8"}}>Roadmap</span>

<button
onClick={connectWallet}
style={{
background:"#F5B841",
border:"none",
padding:"10px 16px",
borderRadius:"10px",
fontWeight:700,
cursor:"pointer"
}}
>

{wallet ? wallet.slice(0,6)+"..."+wallet.slice(-4) : "Connect Wallet"}

</button>

</nav>

</header>


{/* HERO */}

<section style={{padding:"100px 0 60px 0",position:"relative"}}>

<div style={{
position:"absolute",
top:"120px",
right:"180px",
width:"500px",
height:"500px",
opacity:0.12,
pointerEvents:"none"
}}>

<svg viewBox="0 0 800 600" fill="none" stroke="#00966E" strokeWidth="2">

<path d="M125 280 L210 250 L300 260 L390 240 L470 260 L540 300 L600 340 L580 400 L520 430 L440 420 L360 440 L300 420 L240 410 L180 370 Z"/>

</svg>

</div>

<div style={{
display:"grid",
gridTemplateColumns:"1fr 420px",
gap:"40px",
alignItems:"center"
}}>

<div>

<div style={{
display:"inline-block",
padding:"8px 14px",
border:"1px solid rgba(245,184,65,0.25)",
background:"rgba(245,184,65,0.1)",
color:"#F5B841",
borderRadius:"999px",
fontSize:"12px",
marginBottom:"24px"
}}>
Global Community Token
</div>

<h1 style={{fontSize:"72px",lineHeight:1.05}}>
Digital Lev for the <span style={{color:"#F5B841"}}>Web3 world</span>
</h1>

<p style={{
maxWidth:"760px",
color:"#A3A8B8",
fontSize:"22px",
lineHeight:1.7,
marginTop:"24px"
}}>
A global community token inspired by the Bulgarian lev,
built with a modern Web3 identity and fair-launch mindset.
</p>

</div>


{/* TOKEN CARD */}

<div style={{
background:"rgba(255,255,255,0.03)",
border:"1px solid rgba(255,255,255,0.1)",
borderRadius:"20px",
padding:"28px"
}}>

<div style={{color:"#F5B841",fontWeight:700}}>
LEV Token
</div>

<div style={{color:"#A3A8B8",fontSize:"14px",marginBottom:"20px"}}>
Digital Lev overview
</div>

<div style={{display:"grid",gap:"12px"}}>

<div style={{display:"flex",justifyContent:"space-between"}}>
<span style={{color:"#A3A8B8"}}>Network</span>
<span>Base</span>
</div>

<div style={{display:"flex",justifyContent:"space-between"}}>
<span style={{color:"#A3A8B8"}}>Supply</span>
<span>100,000,000</span>
</div>

<div style={{display:"flex",justifyContent:"space-between"}}>
<span style={{color:"#A3A8B8"}}>Tax</span>
<span>0%</span>
</div>

</div>

</div>

</div>

</section>


{/* TOKENOMICS */}

<section style={{marginTop:"80px"}}>

<h2 style={{fontSize:"34px"}}>Tokenomics</h2>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(4,1fr)",
gap:"20px",
marginTop:"24px"
}}>

{tokenomics.map(item=>(
<div key={item.label} style={{
border:"1px solid rgba(255,255,255,0.1)",
background:"rgba(255,255,255,0.04)",
borderRadius:"24px",
padding:"24px"
}}>

<div style={{color:"#A3A8B8"}}>{item.label}</div>

<div style={{color:"#F5B841",fontSize:"42px",fontWeight:700}}>
{item.value}
</div>

<div style={{color:"#A3A8B8",fontSize:"14px"}}>
{item.note}
</div>

</div>
))}

</div>

</section>


{/* COMMUNITY */}

<section style={{marginTop:"120px"}}>

<h2 style={{fontSize:"34px"}}>Community</h2>

<div style={{
display:"flex",
gap:"20px",
marginTop:"30px",
flexWrap:"wrap"
}}>

<a href="#" style={{
padding:"14px 20px",
borderRadius:"14px",
border:"1px solid rgba(255,255,255,0.15)",
textDecoration:"none",
color:"white"
}}>
X / Twitter
</a>

<a href="#" style={{
padding:"14px 20px",
borderRadius:"14px",
border:"1px solid rgba(255,255,255,0.15)",
textDecoration:"none",
color:"white"
}}>
Telegram
</a>

<a href="#" style={{
padding:"14px 20px",
borderRadius:"14px",
border:"1px solid rgba(255,255,255,0.15)",
textDecoration:"none",
color:"white"
}}>
Discord
</a>

</div>

</section>


{/* ROADMAP */}

<section style={{marginTop:"120px"}}>

<h2 style={{fontSize:"34px"}}>Roadmap</h2>

<div style={{
display:"flex",
gap:"20px",
marginTop:"30px",
flexWrap:"wrap"
}}>

<div style={{
border:"1px solid rgba(255,255,255,0.1)",
borderRadius:"20px",
padding:"20px",
background:"rgba(255,255,255,0.03)"
}}>
Phase 1 — Launch
</div>

<div style={{
border:"1px solid rgba(255,255,255,0.1)",
borderRadius:"20px",
padding:"20px",
background:"rgba(255,255,255,0.03)"
}}>
Phase 2 — Community
</div>

<div style={{
border:"1px solid rgba(255,255,255,0.1)",
borderRadius:"20px",
padding:"20px",
background:"rgba(255,255,255,0.03)"
}}>
Phase 3 — DEX Listing
</div>

<div style={{
border:"1px solid rgba(255,255,255,0.1)",
borderRadius:"20px",
padding:"20px",
background:"rgba(255,255,255,0.03)"
}}>
Phase 4 — Utility
</div>

</div>

</section>


{/* FOOTER */}

<footer style={{
marginTop:"140px",
paddingTop:"40px",
borderTop:"1px solid rgba(255,255,255,0.1)",
display:"flex",
justifyContent:"space-between",
flexWrap:"wrap",
gap:"20px"
}}>

<div>

<div style={{
fontSize:"22px",
fontWeight:700,
color:"#F5B841"
}}>
LEV
</div>

<div style={{
color:"#A3A8B8",
marginTop:"8px",
fontSize:"14px"
}}>
Digital Lev — Web3 community token
</div>

</div>

<div style={{color:"#A3A8B8",fontSize:"14px"}}>
© {new Date().getFullYear()} Digital Lev
</div>

</footer>

</div>

</div>

)

}
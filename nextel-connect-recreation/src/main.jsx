import React, {useMemo, useState} from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight, ChevronDown, Check, Globe2, ShieldCheck, SlidersHorizontal,
  Smartphone, WalletCards, Activity, Plus, Minus, Menu, X, Zap, Users,
  CreditCard, BarChart3, Sparkles
} from "lucide-react";
import "./styles.css";

const packages = [
  {
    name: "Diamond eSIM",
    price: "$10.50",
    desc: "Ideal for beginners looking for a steady entry into the earning platform.",
    features: ["Access to allocated phone numbers","Earn per minute of call activity","Real-time earnings updates","Personalized earnings dashboard","Basic earning capacity"]
  },
  {
    name: "Royal eSIM",
    price: "$17.50",
    popular: true,
    desc: "For users ready to maximize earnings with higher minutes and increased earning.",
    features: ["More allocated phone numbers","Higher earning per minute","Increased daily earning capacity","Full access to earning features","Priority access to new feature"]
  }
];

const faqs = [
  ["What is Nextel?", "Nextel is a virtual telecom operator and performance advertising network with a verified audience that brands pay to reach."],
  ["How does Nextel work?", "Nextel connects top brands with a verified, high-value audience. It is a win-win ecosystem built on mutual growth: brands spend to reach, and our audience engages to earn!"],
  ["How do I get started?", "Register for free and activate your eSIM. Stay connected, grow, and earn."],
  ["What ad formats are available on Nextel?", "The three ad formats available on Nextel are: Sponsored Calls, Sponsored SMS, and Interactive Push Alerts."],
  ["What is Nextel eSIM?", "Nextel eSIM is a unique virtual number. It serves as your membership card, your financial access pass, and your proof of belonging on the network."],
  ["What are the eSIM plans?", "There are two distinct eSIM plans: Diamond and Royal. The eSIM plan you choose determines the level of services and products you'll get."],
  ["What is Nextel's personalized website?", "NexPage is a free personal website that Nextel builds and launches for you the moment you activate your eSIM. You do not design it, host it, or manage it; Nextel handles all of that."],
  ["How do I make money on Nextel?", "You can make money on Nextel through Sponsored Calls, Sponsored SMS, becoming a shareholder, and having a personalized website!"],
  ["How do I withdraw?", "You can spend your earnings using a personalized card, or withdraw via bank transfer."]
];

function Counter({label, value, setValue, min=1, max=99}) {
  return <div className="param">
    <span>{label}</span>
    <div className="counter">
      <button onClick={()=>setValue(Math.max(min,value-1))}><Minus size={14}/></button>
      <b>{value}</b>
      <button onClick={()=>setValue(Math.min(max,value+1))}><Plus size={14}/></button>
    </div>
  </div>
}

function App(){
  const [mobileOpen,setMobileOpen] = useState(false);
  const [calls,setCalls] = useState(4);
  const [duration,setDuration] = useState(5);
  const [rate,setRate] = useState(1);
  const [plan,setPlan] = useState(300);
  const [openFaq,setOpenFaq] = useState(null);

  const earnings = useMemo(()=>Math.round(calls*duration*rate*(plan===500?1.25:1)*7),[calls,duration,rate,plan]);

  return <div className="site">
    <header className="nav">
      <a className="logo" href="#"><span className="logoMark">N</span><span>NEXTEL<span className="muted">CONNECT</span></span></a>
      <nav className={mobileOpen ? "navLinks open":"navLinks"}>
        <a href="#home" onClick={()=>setMobileOpen(false)}>Home</a>
        <a href="#calculator" onClick={()=>setMobileOpen(false)}>Earning Hub</a>
        <a href="#process" onClick={()=>setMobileOpen(false)}>How it Works</a>
        <a href="#packages" onClick={()=>setMobileOpen(false)}>Packages</a>
        <a href="#faq" onClick={()=>setMobileOpen(false)}>FAQ</a>
        <div className="mobileBtns"><a className="btn ghost" href="#signin">Sign in</a><a className="btn primary" href="#signup">Sign Up</a></div>
      </nav>
      <div className="navBtns"><a className="btn ghost" href="#signin">Sign in</a><a className="btn primary" href="#signup">Sign Up</a></div>
      <button className="menuBtn" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="heroGlow"/>
        <div className="heroCopy">
          <div className="eyebrow"><span className="pulse"/> eSIM VERIFIED AD NETWORK.</div>
          <h1>Launch your campaign:<br/><span>Reach 100% verified</span><br/>human audiences globally.</h1>
          <p>Register for free, activate your eSIM, and grow your business!</p>
          <a className="btn primary big" href="#signup">Start Earning Now <ArrowRight size={18}/></a>
          <div className="trust"><div className="avatarStack"><i/><i/><i/><i/></div><span><b>1M+</b> active subscribers</span></div>
        </div>
        <div className="heroVisual">
          <div className="orb orb1"/><div className="orb orb2"/>
          <div className="phone">
            <div className="phoneTop">NEXTEL <span>●</span></div>
            <div className="phoneBalance">$50.00</div>
            <div className="phoneLabel">Today's earnings</div>
            <div className="miniChart"><i/><i/><i/><i/><i/><i/><i/></div>
            <div className="phoneRow"><span>Call activity</span><b>+24.8%</b></div>
            <div className="phoneCard"><Activity size={16}/> Track Activity <span>›</span></div>
          </div>
          <div className="floatCard fc1"><Users size={16}/><b>1M+</b><small>Active Subscribers</small></div>
          <div className="floatCard fc2"><WalletCards size={16}/><b>500M+</b><small>Call Minutes</small></div>
        </div>
      </section>

      <section className="stats">
        <div><span className="statIcon"><Globe2/></span><b>1M+</b><small>Active Subscribers</small></div>
        <div><span className="statIcon"><Zap/></span><b>500M+</b><small>Sponsored minutes delivered</small></div>
        <div><span className="statIcon"><ShieldCheck/></span><b>100%</b><small>Verified human reach</small></div>
        <div><span className="statIcon"><BarChart3/></span><b>24/7</b><small>Real-time activity</small></div>
      </section>

      <section id="calculator" className="section calculatorSection">
        <div className="sectionHead">
          <div><span className="kicker">TRACK ACTIVITY</span><h2>See Your Earning<br/><span>Potential</span></h2></div>
          <p>Estimate how much you can earn based on your call minutes, activity, and selected package.</p>
        </div>
        <div className="calculator">
          <div className="params">
            <span className="label">PARAMETERS</span>
            <Counter label="Calls Per Day Qty" value={calls} setValue={setCalls}/>
            <Counter label="Avg Duration Min" value={duration} setValue={setDuration} min={1} max={60}/>
            <Counter label="Earning Per Min Min" value={rate} setValue={setRate} min={1} max={20}/>
            <div className="param"><span>Package Selection</span><div className="planToggle">
              <button className={plan===300?"active":""} onClick={()=>setPlan(300)}>300Min</button>
              <button className={plan===500?"active":""} onClick={()=>setPlan(500)}>500Min</button>
            </div></div>
          </div>
          <div className="earnings">
            <div className="earnTop"><span>Projected Earnings</span><b>${earnings}</b></div>
            <div className="chart"><div className="y">$50</div><div className="bars">{[38,55,44,72,58,82,65].map((h,i)=><div className="barWrap" key={i}><i style={{height:h+"%"}}/><small>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small></div>)}</div></div>
            <div className="variance"><span>Activity Variance</span><b>Week 12 Projections</b></div>
            <div className="max"><Sparkles size={18}/><div><b>Maximize Your Earnings</b><span>Upgrade your package to unlock higher daily returns.</span></div></div>
          </div>
        </div>
      </section>

      <section className="section apart">
        <div className="centerHead"><span className="kicker">AT NEXTEL CONCEPT.</span><h2>What Sets Us <span>Apart</span></h2><p>We deliver your campaigns directly over active mobile networks with 100% verified human reach and zero bot engagement.</p></div>
        <div className="featureGrid">
          {[
            [Globe2,"Direct Placement","Reach targeted audiences with automated, real-time ad placements."],
            [BarChart3,"Global Scale","Distribute campaigns across a growing worldwide network."],
            [ShieldCheck,"Verified Traffic","Network device verification helps keep interactions human."],
            [SlidersHorizontal,"Custom Spending","Choose a campaign approach that fits your budget."]
          ].map(([Icon,t,d])=><div className="feature" key={t}><div className="featureIcon"><Icon/></div><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <div className="shareCard"><div className="shareGraphic"><div className="shareCircle">N</div><div className="shareLines"><i/><i/><i/></div></div><div><span className="kicker">NEXTEL SHARES</span><h3>Become our primary shareholder</h3><p>Unlock the ability to earn from call activity generated. Our real-time engine helps you track every second of potential revenue.</p><a href="#packages">Explore packages <ArrowRight size={16}/></a></div></div>
      </section>

      <section id="process" className="section process">
        <div className="centerHead"><span className="kicker">THE PROCESS</span><h2>How it <span>Works?</span></h2><p>Follow our streamlined process to activate your eSIM and start earning in minutes.</p></div>
        <div className="steps">
          {[
            ["01","Register for free.","Create your account in just a few steps and access our complete suite of telecom products within seconds.",Smartphone],
            ["02","Activate eSIM","Once registered, navigate to your dashboard and select Activate eSIM to browse and connect with our network.",Zap],
            ["03","Connect, grow your business, and earn.","Launch targeted ads, connect with verified users, and let your activity create an earning opportunity.",WalletCards]
          ].map(([n,t,d,Icon])=><div className="step" key={n}><div className="stepNo">{n}</div><div className="stepIcon"><Icon/></div><h3>{t}</h3><p>{d}</p></div>)}
        </div>
        <div className="ready"><span>READY TO START?</span><a className="btn primary" href="#signup">Create Your Free Account <ArrowRight size={17}/></a></div>
      </section>

      <section id="packages" className="section packages">
        <div className="centerHead"><span className="kicker">CHOOSE YOUR PLAN</span><h2>Choose Your <span>Earning Package</span></h2><p>Higher packages give you more minutes, more contacts, and higher earning potential. Start small or go big.</p></div>
        <div className="packageGrid">
          {packages.map(p=><div className={"package "+(p.popular?"popular":"")} key={p.name}>
            {p.popular&&<div className="popularTag">POPULAR</div>}
            <div className="packageIcon"><CreditCard/></div><h3>{p.name}</h3><div className="price">{p.price}</div><p>{p.desc}</p><a className={"btn "+(p.popular?"primary":"outline")} href="#signup">{p.popular?"Upgrade & Earn More":"Get Started"} <ArrowRight size={16}/></a>
            <div className="key">Key Features:</div><ul>{p.features.map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul>
          </div>)}
        </div>
      </section>

      <section className="cta">
        <div className="ctaGlow"/><div className="ctaCopy"><span className="kicker">GET STARTED IN MINUTES</span><h2>Start building your<br/><span>earning potential.</span></h2><p>Sign up for free, choose your package, and start earning. Your dashboard is ready to track your progress.</p><a className="btn primary big" href="#signup">Start Earning Now <ArrowRight size={18}/></a></div><div className="ctaArt"><div className="ring r1"/><div className="ring r2"/><div className="ctaPhone"><WalletCards size={34}/><b>Nextel</b><span>Grow daily</span></div></div>
      </section>

      <section id="faq" className="section faq">
        <div className="centerHead"><span className="kicker">FAQ</span><h2>Common questions <span>answered</span></h2></div>
        <div className="faqList">{faqs.map(([q,a],i)=><div className={"faqItem "+(openFaq===i?"open":"")} key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{q}</span><ChevronDown size={18}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div>
      </section>
    </main>

    <footer className="footer">
      <div className="footerMain"><div className="footerBrand"><a className="logo" href="#"><span className="logoMark">N</span><span>NEXTEL<span className="muted">CONNECT</span></span></a><p>Track calls, monitor earnings and grow your income in one place. Every action moves you closer to increment.</p></div><div><h4>Quick Links</h4><a href="#home">Home</a><a href="#process">How it Works</a><a href="#packages">Packages</a><a href="#faq">FAQ</a></div><div><h4>Support</h4><p>Need help? We typically respond within 24 hours. You are our priority.</p><a href="#support">Contact support</a></div><div><h4>Company</h4><a href="#privacy">Privacy Policy</a><a href="#terms">Terms</a></div></div>
      <div className="copyright">© 2026 Nextel Connect. All rights reserved.</div>
    </footer>
  </div>
}

createRoot(document.getElementById("root")).render(<App/>);

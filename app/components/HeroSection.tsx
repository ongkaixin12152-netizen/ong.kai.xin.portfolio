"use client";

import ScrambleText from "./ScrambleText";
import RevealOnScroll from "./RevealOnScroll";
import ProfileCard from "./ProfileCard"; // 👈 召唤卡片！


const tools = ["3ds Max", "Unity", "Processing", "Pure Data", "Webflow", "Figma"];

export default function HeroSection() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center px-8 relative overflow-hidden"
      style={{ paddingBottom: "5rem", paddingTop: "6rem" }}
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* 左侧：文字内容 */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <RevealOnScroll delay={0}>
            <p className="font-mono uppercase mb-8 lg:mb-14" style={{ fontSize: "11px", letterSpacing: "0.3em", color: "#2E2E5A" }}>
             DIGITAL PORTFOLIO — 2026
            </p>
          </RevealOnScroll>

          <h1 className="font-black leading-[0.9] mb-10 lg:mb-14" style={{ fontSize: "clamp(3rem, 11vw, 7rem)", letterSpacing: "-0.02em" }}>
            <span style={{ color: "#6868A0", display: "block" }}>HELLO,</span>
            <span style={{ color: "#6868A0", display: "block" }}>I AM</span>
            <ScrambleText text="ONG KAI XIN" delay={400} className="gradient-text" />
          </h1>

          <RevealOnScroll delay={200}>
            <p className="max-w-md text-base leading-relaxed mb-12" style={{ color: "#6868A0" }}>
              I build interactive digital worlds, blending 3D design, audio-visual systems, and seamless web development.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={400}>
            <div className="flex items-center gap-4 flex-wrap mb-12">
              <a href="#web-design" className="px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 shadow-lg shadow-indigo-500/30" style={{ background: "#7C5CFC", color: "#ffffff" }} onMouseEnter={e => (e.currentTarget.style.background = "#8B6DFD")} onMouseLeave={e => (e.currentTarget.style.background = "#7C5CFC")}>
                View Work
              </a>
              <a href="mailto:your@email.com" className="glass px-6 py-3 rounded-full text-sm transition-colors duration-300" style={{ color: "#7b7cd6" }} onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(124,92,252,0.5)")} onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}>
                Contact
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={600}>
            <div className="flex flex-wrap gap-4">
              {tools.map((tool) => (
                <span key={tool} className="font-mono uppercase bg-white/5 px-3 py-1.5 rounded-md" style={{ fontSize: "10px", letterSpacing: "0.15em", color: "#6868A0", border: "1px solid rgba(255,255,255,0.05)" }}>
                  {tool}
                </span>
              ))}
            </div>
          </RevealOnScroll>
        </div>

        {/* === 右侧：高级 3D Profile Card === */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end mt-12 lg:mt-0 relative">
          <RevealOnScroll delay={500}>
            <div className="relative">
              {/* 实习标签悬浮在卡片右上方 */}
              <div className="absolute -top-4 -right-4 z-50 bg-[#7C5CFC]/90 backdrop-blur-md text-white text-[11px] font-mono px-4 py-2 rounded-full flex items-center gap-2 shadow-xl whitespace-nowrap pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                Internship from July to October
              </div>

              {/* 完美嵌入的卡片！ */}
              <ProfileCard 
                avatarUrl="/my-photo.jpg"
                handle="ongkaixin12152@gmail.com"
                status="Online"
                contactText="Contact Me"
                behindGlowEnabled={true} 
              />
            </div>
          </RevealOnScroll>
        </div>
        
      </div> 

      {/* 底部小箭头 */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex justify-center">
        <div className="bounce-slow" style={{ color: "#6868A0" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </div>
      </div>
    </section>
  );
}
"use client";

import RevealOnScroll from "./RevealOnScroll";
import LogoLoop from "./Logoloop";

export default function SkillsSection() {
  // === 第一排图标 (向下滚) ===
  const column1 = [
    { src: "/logos/logos3dsmax.png", alt: "3ds Max" },
    { src: "/logos/logosps.png", alt: "Photoshop" },
    { src: "/logos/logosunity.png", alt: "Unity" },
    { src: "/logos/logosfigma.png", alt: "Figma" },
    { src: "/logos/logosae.png", alt: "After Effects"},
 
  ].map((logo) => ({
    node: (
      <div className="py-2">
        <img 
          src={logo.src} 
          alt={logo.alt} 
          className="w-14 h-14 md:w-20 md:h-20 object-contain transition-all duration-300 hover:scale-110" 
        />
      </div>
    )
  }));

  // === 第二排图标 (向上滚) ===
  const column2 = [
    { src: "/logos/logosblender.png", alt:"Blender"},
    { src: "/logos/logosarduino.png", alt:"Arduino"},
    { src: "/logos/logospd.png", alt: "Pure data" },
    { src: "/logos/logoswebflow.png", alt: "Webflow" },
    { src: "/logos/logosai.png", alt: "Illustrator"},
   
  ].map((logo) => ({
    node: (
      <div className="py-2">
        <img 
          src={logo.src} 
          alt={logo.alt} 
          className="w-14 h-14 md:w-20 md:h-20 object-contain transition-all duration-300 hover:scale-110" 
        />
      </div>
    )
  }));

  // === 第三排图标 (向下滚 - 使用 column1 的数据) ===
  const column3 = [
     { src: "/logos/logoswix.png", alt: "Wix" },
    { src: "/logos/logoshtml.png", alt: "HTML" },
    { src: "/logos/logospro.png", alt: "Processing" },
     { src: "/logos/logosclaude.png", alt: "Claude"},
    { src: "/logos/logoscss.png", alt: "CSS" },
    { src: "/logos/logosjava.png", alt: "JavaScript"},
  ].map((logo) => ({
    node: (
      <div className="py-2">
        <img 
          src={logo.src} 
          alt={logo.alt} 
          className="w-14 h-14 md:w-20 md:h-20 object-contain transition-all duration-300 hover:scale-110" 
        />
      </div>
    )
  }));


  return (
    <section id="skills" className="relative py-24 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* --- 标题部分 --- */}
        <RevealOnScroll delay={0}>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-black/50 tracking-tighter uppercase">
              Background <span style={{ color: "#7C5CFC" }}>& Skills</span>
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#7C5CFC]/50 to-transparent"></div>
          </div>
        </RevealOnScroll>

        {/* 关键修复：外层 grid 容器 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* === 左侧：个人简介 & 教育背景 === */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <RevealOnScroll delay={200}>
              <div 
                className="glass p-8 md:p-10 rounded-3xl relative overflow-hidden group 
                           transition-all duration-500 ease-out
                           hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(124,92,252,0.15)]
                           border border-white/10 hover:border-[#7C5CFC]/50"
              >
                {/* 交互核心光晕 */}
                <div 
                  className="absolute -top-20 -right-20 w-64 h-64 bg-[#7C5CFC] rounded-full blur-[80px] pointer-events-none
                             opacity-10 transition-all duration-700 ease-in-out
                             group-hover:opacity-30 group-hover:scale-150 group-hover:-translate-x-10 group-hover:translate-y-10"
                ></div>

                <div className="relative z-10">

                  {/* Education Block */}
<div className="mb-8 border-b border-black/70 pb-8 transition-all duration-500 group-hover:border-black/20">
  <p className="font-mono text-[#7C5CFC] text-xs uppercase tracking-widest mb-2">Education</p>
  
  {/* 标题：Hover 时从原本的颜色变成深黑色 */}
  <h3 className="text-xl font-bold text-black/70 mb-1 leading-tight transition-colors duration-500 
                 group-hover:text-[#1a1a1a]"> 
    Bachelor in Immersive Media Design
  </h3>
  
  <p className="text-[#A0A0C0] text-sm transition-colors duration-500 
                group-hover:text-[#333333]">
    Multimedia University — <span className="text-[#7C5CFC] font-semibold">Studying</span>
  </p>
</div>

                 {/* Bio Block */}
<div>
  <p className="font-mono text-[#7C5CFC] text-xs uppercase tracking-widest mb-3">About Me</p>
  {/* 简介文字：Hover 时变成深灰色 */}
  <p className="text-[#A0A0C0] leading-relaxed text-sm md:text-[15px] transition-colors duration-500 
                group-hover:text-[#2d2d2d]">
    I’ve always been interested in design and digital media, and I enjoy exploring different ways to create visuals that are simple, clean, and easy to understand. 
    <br /><br />
    I’m still in the process of improving my skills, but I’m someone who is willing to learn, try new things, and take feedback seriously. I enjoy figuring things out step by step, especially when working on creative projects. 
    <br /><br />
    Right now, I’m looking for opportunities to gain more real-world experience and continue growing, both creatively and professionally.
  </p>
</div>
                </div>

                {/* 底部装饰线条 */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#7C5CFC] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              </div>
            </RevealOnScroll>
          </div>

          {/* === 右侧：三排交错垂直滚动 === */}
          <div className="lg:col-span-7 flex justify-center gap-4 md:gap-8 h-[500px]">
            {/* 第一排 */}
            <div className="relative w-20 md:w-28 rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5">
              <LogoLoop logos={column1} speed={80} direction="down" gap={40} logoHeight={80} fadeOut={true} fadeOutColor="#e8deff" pauseOnHover={true} />
            </div>

            {/* 第二排 */}
            <div className="relative w-20 md:w-28 rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5">
              <LogoLoop logos={column2} speed={80} direction="up" gap={40} logoHeight={80} fadeOut={true} fadeOutColor="#e8deff" pauseOnHover={true} />
            </div>

            {/* 第三排 */}
            <div className="relative w-20 md:w-28 rounded-2xl overflow-hidden bg-white/[0.02] border border-white/5">
              <LogoLoop logos={column3} speed={80} direction="down" gap={40} logoHeight={80} fadeOut={true} fadeOutColor="#e8deff" pauseOnHover={true} />
            </div>
          </div>

        </div> {/* grid 结束 */}
      </div>
    </section>
  );
}
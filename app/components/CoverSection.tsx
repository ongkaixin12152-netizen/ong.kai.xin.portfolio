"use client";

import React, { useEffect, useState } from "react";
import ColorBends from "./ColorBends"; 

export default function CoverSection() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [mounted, setMounted] = useState(false);

 useEffect(() => {
  setMounted(true);
  
  // 锁定初始滚动
  document.body.style.overflow = isRevealed ? 'auto' : 'hidden';
  
  const handleWheel = (e: WheelEvent) => {
    if (!isRevealed) {
      // 只要检测到向下滚动 (deltaY > 0)
      if (e.deltaY > 10) {
        e.preventDefault(); // 阻止原生乱滚
        setIsRevealed(true);

        // 🚀 核心：精准跳转到 HeroSection
        setTimeout(() => {
          const heroSection = document.getElementById('about'); // 对应 HeroSection 的 id
          if (heroSection) {
            heroSection.scrollIntoView({ 
              behavior: 'smooth', 
              block: 'start' 
            });
          }
        }, 100); // 100ms 延迟，配合封面抽离的动画感
      }
    } else {
      // 如果在下面想滑回封面
      if (window.scrollY <= 10 && e.deltaY < -20) {
        setIsRevealed(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // 注意：passive: false 必须写，否则 preventDefault 无效
  window.addEventListener("wheel", handleWheel, { passive: false });
  return () => window.removeEventListener("wheel", handleWheel);
}, [isRevealed]);

  if (!mounted) return null;

  return (
    <section 
      className={`fixed inset-0 w-full h-screen z-[999] transition-transform duration-[1200ms] ease-[cubic-bezier(0.85,0.15,0.15,1)] ${
        isRevealed ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{ background: "#ffffff" }} 
    >
      {/* 🌌 背景层 */}
  <div className="absolute inset-0 z-0">
  <ColorBends
    rotation={0}
    // 🚀 核心修改 1：将 speed 从 0.15 或 0.2 提高到 0.5 - 0.8
    // 这个数值控制流体在屏幕上“流动”的快慢
    speed={0.3}          
    
    colors={["#febef9","#a8b7ff","#fff29e"]}
    transparent={true}
    autoRotate={0}
    scale={2.3}
    
    // 🚀 核心修改 2：提高 frequency 会让线条变细且波动更频繁
    frequency={2.0}      
    
    // 🚀 核心修改 3：提高 warpStrength 会让流体“扭动”得更剧烈
    warpStrength={1.5}   
    
    mouseInfluence={0.4} // 稍微加强鼠标影响，让它反馈更快
    parallax={0.3}
    noise={0.3}
  />
</div>
      {/* 💎 UI 内容层 - 核心修改点：改为 justify-center 让内容完全居中 */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none">
        
        {/* 顶部副标题 - 改为绝对定位，不挤占中间字体的空间 */}
        <p className="absolute top-16 font-mono text-[15px] tracking-[2em] text-indigo-300 uppercase opacity 80 animate-pulse">
           2026
        </p>

        {/* 🚀 ✅ 字体大小修正：将 14rem 缩小为更优雅的尺寸 */}
        {/* 🚀 ✅ 核心修改：将 gap-2 md:gap-5 增加到更宽的间距 */}
<div className="flex gap-4 md:gap-12 perspective-2000 pointer-events-auto">
  {"PORTFOLIO".split("").map((char, i) => (
    <span
      key={i}
      className="apple-letter text-5xl sm:text-7xl md:text-[9rem] font-black block cursor-pointer"
      style={{ animationDelay: `${i * 0.08}s` }}
    >
      {char}
    </span>
  ))}
</div>

{/* 🚀 ✅ 新增：下滑提示指示器 */}
<div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity40 pointer-events-none">
  {/* 极简的流动线条 */}
  <div className="w-[3px] h-12 bg-slate-100 relative overflow-hidden rounded-full">
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-indigo-500 to-transparent animate-scrollLine"></div>
  </div>
  
  {/* 极细的提示文字 */}
  <span className="font-mono text-[10px] tracking-[0.5em] text-slate200 uppercase">
    Scroll to explore
  </span>
</div>

        {/* 底部信息 - 同样改为绝对定位，确保不影响中间的对齐 */}
        <div className="absolute bottom-16 flex flex-col items-center space-y-10">
          <p className="font-mono text-xs md:text-sm text-slate-400 tracking-[0.8em] uppercase opacity 40">
            ONG KAI XIN
          </p>
          <div className="flex flex-col items-center gap-4 group cursor-pointer pointer-events-auto" onClick={() => setIsRevealed(true)}>
             <div className="w-[1px] h-12 bg-slate-100 relative overflow-hidden group-hover:h-16 transition-all duration-700">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-indigo-400 to-transparent animate-scrollLine"></div>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-2000 { perspective: 2000px; transform-style: preserve-3d; }

        .apple-letter {
          opacity: 0;
          transform: translateY(20px) translateZ(-100px);
          animation: appleIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          background: linear-gradient(180deg, #565375 0%, #812e77 40%, #f658f1 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 
            0.5px 0.5px 0px rgba(42, 42, 42, 0.8),
            0 20px 40px rgba(99,102,241,0.08);
          transition: all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        }

        .apple-letter:hover {
          transform: none !important; 
          background: linear-gradient(180deg, #3700ff 0%, #0be2ed 100%);
          -webkit-background-clip: text;
          text-shadow: 0 0 20px rgba(168,183,255,0.3);
        }

        @keyframes appleIn { to { opacity: 1; transform: translateY(0) translateZ(0); } }
        @keyframes scrollLine { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
      `}</style>
    </section>
  );
}
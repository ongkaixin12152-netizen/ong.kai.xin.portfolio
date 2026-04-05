import Navbar from "./components/Navbar";
import CoverSection from "./components/CoverSection"; 
import HeroSection from "./components/HeroSection";
import SkillsSection from "./components/SkillsSection";
import ThreeDSection from "./components/ThreeDSection";
import InteractiveAVSection from "./components/InteractiveAVSection";
import GameSection from "./components/GameSection";
import WebDesignGallery from "./components/WebDesignGallery";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* 💡 建议：Navbar 的 z-index 应该低于 CoverSection (999)，
         这样封面滑上去的时候，Navbar 才会像从封面后面“浮现”出来一样。
      */}
      <Navbar /> 
      
      <main className="relative">
        {/* 1. 封面层 (z-[999])
           它会固定在屏幕上，直到触发 isRevealed 向上抽离。
        */}
        <CoverSection /> 
        
        {/* 2. 内容容器
           当 CoverSection 抽离后，这里的内容将精准对齐。
        */}
        <div className="relative">
          {/* HeroSection 就是你的 About 画面，ID 为 "about" */}
          <HeroSection />
          
          <SkillsSection />
          <ThreeDSection />
          <InteractiveAVSection />
          <GameSection />
          <WebDesignGallery />
        </div>
      </main>
      
      <Footer />

     
    </>
  );
}
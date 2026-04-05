"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  // 🚀 核心：初始化Ref空间，防止 map 时报错
  const dotsRef = useRef<(HTMLDivElement | null)[]>(new Array(10).fill(null));
  const mousePos = useRef({ x: -100, y: -100 });
  const dotsPos = useRef(
    new Array(10).fill(0).map(() => ({ x: -100, y: -100 }))
  );
  // 使用 useRef 存储悬停状态，防止不必要的重新渲染
  const isHovering = useRef(false);

  useEffect(() => {
    // 隐藏原生鼠标指针
    document.body.style.cursor = "none";

    const handleMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // ✅ 检测是否悬停在交互元素上 (包括你之前的 apple-letter)
      const target = e.target as HTMLElement;
      isHovering.current = !!target.closest(
        'a, button, [data-cursor="hover"], .apple-letter'
      );
    };

    const animate = () => {
      // 1. 第一个粒子（头部）以较快的速度跟随鼠标
      let { x, y } = mousePos.current;
      dotsPos.current[0].x += (x - dotsPos.current[0].x) * 0.35;
      dotsPos.current[0].y += (y - dotsPos.current[0].y) * 0.35;

      // 2. 后续粒子产生物理拖尾
      for (let i = 1; i < 10; i++) {
        const prev = dotsPos.current[i - 1];
        const cur = dotsPos.current[i];
        
        // 惯性系数：越往后越慢，产生果冻拉伸感
        const spring = 0.35 - i * 0.03; 
        cur.x += (prev.x - cur.x) * spring;
        cur.y += (prev.y - cur.y) * spring;
      }

      // 3. 更新所有粒子的 DOM 状态
      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;

        const pos = dotsPos.current[i];
        const sizeScale = 1 - i * 0.08;
        const opacityScale = 1 - i * 0.08;

        // ✅ 核心修改 1：根据悬停状态改变颜色
        if (isHovering.current) {
          // 🚀 经过（悬停）时变为亮丽的珍珠粉色 (呼应封面流体色彩)
          dot.style.backgroundColor = "#febef9"; 
          // 悬停时加一个微弱的粉色发光，增加通透感
          dot.style.boxShadow = i === 0 ? "0 0 20px rgba(254, 190, 249, 0.6)" : "none";
        } else {
          // 🚀 ✅ 默认状态为深邃的靛蓝深紫 (在白底下清晰且高级)
          dot.style.backgroundColor = "#0140ad"; 
          dot.style.boxShadow = "none"; // 默认去除投影，保持硬边缘感
        }

        dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${sizeScale})`;
        dot.style.opacity = `${opacityScale}`;
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove);
    const raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      {/* 渲染 10 个粒子 */}
      {new Array(10).fill(0).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            dotsRef.current[i] = el;
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "18px",
            height: "18px",
            borderRadius: "50%",
            // ✅ 核心修改 2：默认深紫色
            backgroundColor: "#0140ad",
            pointerEvents: "none",
            zIndex: 9999 - i,
            // 在白背景下直接使用 normal 模式，让粉色更亮丽
            mixBlendMode: "normal", 
            willChange: "transform",
            // ✅ 核心修改 3：增加背景色过渡动画，让变色过程平滑、粘稠
            transition: "background-color 0.4s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s",
            transform: "translate(-100px, -100px)", // 初始隐藏在屏幕外
          }}
        />
      ))}
    </>
  );
}
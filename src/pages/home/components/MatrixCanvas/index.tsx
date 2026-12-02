import { useEffect, useRef } from "react";
import styles from "./index.module.less";

function MatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas: HTMLCanvasElement = canvasRef.current!;
    if (!canvas) return;
    const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
    if (!ctx) return;

    const fontSize = 14;
    // 修改这里可以改首屏字符雨的位置， 500基本满屏；360半屏，
    const PRE_RUN_FRAMES = 500;
    let columns = 0;
    let drops: number[] = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = [];
      for (let i = 0; i < columns; i++) {
        drops.push(Math.floor((Math.random() * -canvas.height) / fontSize));
      }
      for (let i = 0; i < PRE_RUN_FRAMES; i++) draw();
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      frameRef.current++;
      if (frameRef.current % 3 !== 0) return;
      ctx.fillStyle = "rgba(4, 7, 13, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = fontSize + "px Consolas, monospace";
      for (let i = 0; i < columns; i++) {
        const ch = Math.random() > 0.5 ? "1" : "0";
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        ctx.fillStyle =
          Math.random() > 0.975
            ? "rgba(170, 248, 255, 1)"
            : "rgba(0, 229, 255, 0.8)";
        ctx.fillText(ch, x, y);
        if (y > canvas.height && Math.random() > 0.985) drops[i] = 0;
        drops[i]++;
      }
    }
    const timer = setInterval(draw, 50);

    return () => {
      clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.matrix} />;
}

export default MatrixCanvas


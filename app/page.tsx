"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SpiralStyle = {
  color: string;
  amplitude: number;
  speed: number;
  lineWidth: number;
  glow: number;
};

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();

    const interval = window.setInterval(
      updateClock,
      1000
    );

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx =
      canvas.getContext("2d");

    if (!ctx) return;

    let frame = 0;
    let animation = 0;
    let lastFrameTime = 0;
    const frameInterval = 1000 / 30;

    const resize = () => {
      const parent =
        canvas.parentElement;

      if (!parent) return;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        1.25
      );

      canvas.width =
        parent.clientWidth * dpr;

      canvas.height =
        parent.clientHeight * dpr;

      canvas.style.width =
        `${parent.clientWidth}px`;

      canvas.style.height =
        `${parent.clientHeight}px`;

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );
    };

    const drawGrid = (
      width: number,
      height: number
    ) => {
      ctx.lineWidth = 1;

      ctx.strokeStyle =
        "rgba(255,240,230,.05)";

      for (
        let x = 0;
        x <= width;
        x += 40
      ) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (
        let y = 0;
        y <= height;
        y += 24
      ) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const drawSpiralLine = (
      width: number,
      height: number,
      lineIndex: number,
      lineCount: number,
      spiral: number,
      style: SpiralStyle
    ) => {
      const center =
        height / 2;

      const centered =
        lineIndex -
        (lineCount - 1) / 2;

      const linePhase =
        centered * 0.03;

      const spiralPhase =
        spiral === 0
          ? 0
          : Math.PI;

      const motion =
        frame * style.speed;

      ctx.beginPath();

      for (
        let x = 0;
        x <= width;
        x += 3
      ) {
        const p =
          x / width;

        const envelope =
          Math.sin(
            p * Math.PI
          );

        const main =
          Math.cos(
            p *
              Math.PI *
              2 +
              motion +
              spiralPhase +
              linePhase
          );

        const bundle =
          Math.sin(
            p *
              Math.PI *
              2 -
              motion *
                .2 +
              centered *
                .1
          );

        const y =
          center +
          main *
            height *
            style.amplitude *
            envelope +
          bundle *
            height *
            .014 *
            envelope;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.shadowBlur = 0;

      ctx.strokeStyle =
        style.color;

      ctx.lineWidth =
        style.lineWidth;

      ctx.stroke();
    };
    const drawBackgroundWave = (
      width: number,
      height: number,
      lineIndex: number,
      lineCount: number
    ) => {
      const center =
        height / 2;

      const centered =
        lineIndex -
        (lineCount - 1) / 2;

      const phase =
        frame * 0.0018 +
        centered * 0.075;

      ctx.beginPath();

      for (
        let x = 0;
        x <= width;
        x += 3
      ) {
        const p =
          x / width;

        const envelope =
          Math.sin(
            p * Math.PI
          );

        const wave =
          Math.cos(
            p *
              Math.PI *
              2 +
              phase
          );

        const y =
          center +
          wave *
            height *
            0.33 *
            envelope;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.shadowBlur = 0;

      ctx.strokeStyle =
        "rgba(255,95,180,.12)";

      ctx.lineWidth = .6;

      ctx.stroke();
    };

    const drawHUD = (
      width: number,
      height: number
    ) => {
      ctx.shadowBlur = 0;

      ctx.strokeStyle =
        "rgba(255,240,230,.9)";

      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.lineTo(width, 1);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(
        0,
        height - 28
      );
      ctx.lineTo(
        width,
        height - 28
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(
        0,
        height / 2
      );
      ctx.lineTo(
        width,
        height / 2
      );
      ctx.stroke();

      ctx.fillStyle =
        "rgba(255,245,235,.9)";

      ctx.font =
        "11px monospace";

      ctx.textAlign =
        "center";

      for (
        let i = 0;
        i <= 10;
        i++
      ) {
        const x =
          (i / 10) *
          width;

        ctx.beginPath();
        ctx.moveTo(
          x,
          height - 28
        );
        ctx.lineTo(
          x,
          height - 21
        );
        ctx.stroke();

        ctx.fillText(
          `${i - 5}`,
          x,
          height - 8
        );
      }

      ctx.textAlign =
        "left";

      for (
        let i = 0;
        i < 18;
        i++
      ) {
        const y =
          (i / 17) *
          (height - 30);

        ctx.fillText(
          `${(
            1 -
            y /
              (height - 30)
          ).toFixed(1)}`,
          8,
          y + 4
        );
      }
    };

    const render = (timestamp = 0) => {
      if (document.hidden) {
        animation = requestAnimationFrame(render);
        return;
      }

      if (timestamp - lastFrameTime < frameInterval) {
        animation = requestAnimationFrame(render);
        return;
      }

      lastFrameTime = timestamp;

      const width =
        canvas.clientWidth;

      const height =
        canvas.clientHeight;

      if (
        !Number.isFinite(width) ||
        !Number.isFinite(height) ||
        width <= 0 ||
        height <= 28
      ) {
        animation = requestAnimationFrame(render);
        return;
      }

      const graphHeight =
        height - 28;

      ctx.clearRect(
        0,
        0,
        width,
        height
      );

      drawGrid(
        width,
        graphHeight
      );

      drawHUD(
        width,
        height
      );
      for (
        let i = 0;
        i < 8;
        i++
      ) {
        drawBackgroundWave(
          width,
          graphHeight,
          i,
          8
        );
      }

      const cream: SpiralStyle = {
        color:
          "rgba(255,244,232,.88)",
        amplitude: .31,
        speed: .0032,
        lineWidth: .42,
        glow: 2,
      };

      const rose: SpiralStyle = {
        color:
          "rgba(255,170,205,.28)",
        amplitude: .31,
        speed: .0032,
        lineWidth: .40,
        glow: 1,
      };

      const blue: SpiralStyle = {
        color:
          "rgba(150,185,255,.14)",
        amplitude: .31,
        speed: .0032,
        lineWidth: .38,
        glow: 1,
      };

      /*
        Main bundle.
      */
      for (
        let i = 0;
        i < 28;
        i++
      ) {
        drawSpiralLine(
          width,
          graphHeight,
          i,
          28,
          0,
          cream
        );
      }

      /*
        Opposite bundle.
      */
      for (
        let i = 0;
        i < 28;
        i++
      ) {
        drawSpiralLine(
          width,
          graphHeight,
          i,
          28,
          1,
          rose
        );
      }

      /*
        Cool edge highlight.
      */
      for (
        let i = 0;
        i < 6;
        i++
      ) {
        drawSpiralLine(
          width,
          graphHeight,
          i,
          6,
          1,
          blue
        );
      }

      /*
        Oscilloscope sweep.
      */
      const safeWidth =
        Math.max(1, width);

      const sweep =
        (frame * 2.2) %
        safeWidth;

      const gradient =
        ctx.createLinearGradient(
          sweep - 80,
          0,
          sweep + 80,
          0
        );

      gradient.addColorStop(
        0,
        "rgba(255,255,255,0)"
      );

      gradient.addColorStop(
        .5,
        "rgba(255,255,255,.18)"
      );

      gradient.addColorStop(
        1,
        "rgba(255,255,255,0)"
      );

      ctx.fillStyle =
        gradient;

      ctx.fillRect(
        sweep - 80,
        0,
        160,
        graphHeight
      );

      ctx.fillStyle =
        "rgba(255,245,235,.65)";

      ctx.font =
        "10px monospace";

      ctx.textAlign =
        "right";

      ctx.fillText(
        "SIGNAL A",
        width - 16,
        18
      );

      ctx.fillText(
        "SYNC",
        width - 16,
        34
      );

      frame++;

      animation =
        requestAnimationFrame(render);
    };

    resize();

    animation =
      requestAnimationFrame(render);

    window.addEventListener(
      "resize",
      resize
    );

    return () => {
      window.removeEventListener(
        "resize",
        resize
      );

      cancelAnimationFrame(
        animation
      );
    };
  }, []);
  return (
    <main className="landing-page">
      <header className="landing-header">
        <div className="identity">
          <span className="identity-marker">
            ■
          </span>

          <span>
            ZACHARY BRUNS
          </span>
        </div>

        <div className="live-time">
          {time}
        </div>
      </header>

      <Link
        href="/dashboard"
        className="wave-link"
        aria-label="Enter website"
      >
        <canvas
          ref={canvasRef}
          className="wave-canvas"
        />

        <div
          className="wave-crosses"
          aria-hidden="true"
        >
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>

        <div className="enter-label">
          CLICK TO ENTER
        </div>

        <div
          style={{
            position: "absolute",
            top: 14,
            left: 18,
            color:
              "rgba(255,245,235,.55)",
            fontFamily:
              "monospace",
            fontSize: 10,
            letterSpacing: 2,
            pointerEvents:
              "none",
          }}
        >
         SIGNAL ANALYZER
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 14,
            right: 18,
            color:
              "rgba(255,245,235,.55)",
            fontFamily:
              "monospace",
            fontSize: 10,
            letterSpacing: 2,
            pointerEvents:
              "none",
          }}
        >
          CHANNEL 01
        </div>
      </Link>
    </main>
  );
}
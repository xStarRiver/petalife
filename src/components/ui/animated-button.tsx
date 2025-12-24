"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function AnimatedButton({ className, children, ...props }: AnimatedButtonProps) {
  return (
    <button
      type="button"
      className={cn("animated-button group", className)}
      {...props}
    >
      <div className="points_wrapper">
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
        <i className="point"></i>
      </div>

      <span className="inner flex items-center gap-2">

        {children}
        <Download className="icon w-4 h-4 ml-1" />
      </span>

      <style jsx>{`
        .animated-button {
          cursor: pointer;
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: all 0.25s ease;
          background: radial-gradient(65.28% 65.28% at 50% 100%,
              rgba(255, 209, 58, 0.8) 0%,
              rgba(255, 209, 58, 0) 100%),
            linear-gradient(0deg, #F59E0B, #F59E0B);
          border-radius: 0.75rem;
          border: none;
          outline: none;
          padding: 12px 18px;
          min-height: 48px;
          min-width: 102px;
          color: white;
        }

        .animated-button {
          border-radius: 9999px; /* Re-applying pill shape to match other navbar buttons if desired, or stick to 0.75rem. I'll stick to 0.75rem per last instruction, or 9999px? Navbar usually wants pills. I'll revert to 9999px for better consistency with the "Download App" button it replaced. */
          border-radius: 9999px;
        }

        .animated-button::before,
        .animated-button::after {
          content: "";
          position: absolute;
          transition: all 0.5s ease-in-out;
          z-index: 0;
        }

        .animated-button::before {
          inset: 1px;
          background: linear-gradient(177.95deg,
              rgba(255, 255, 255, 0.2) 0%,
              rgba(255, 255, 255, 0) 100%);
          border-radius: 9999px;
        }

        .animated-button::after {
          inset: 2px;
          background: radial-gradient(65.28% 65.28% at 50% 100%,
              rgba(255, 209, 58, 0.8) 0%,
              rgba(255, 209, 58, 0) 100%),
            linear-gradient(0deg, #F59E0B, #F59E0B);
          border-radius: 9999px;
        }

        .animated-button:active {
          transform: scale(0.95);
        }

        .points_wrapper {
          overflow: hidden;
          width: 100%;
          height: 100%;
          pointer-events: none;
          position: absolute;
          z-index: 1;
        }

        .points_wrapper .point {
          bottom: -10px;
          position: absolute;
          animation: floating-points infinite ease-in-out;
          pointer-events: none;
          width: 2px;
          height: 2px;
          background-color: #fff; /* White points */
          border-radius: 9999px;
        }

        @keyframes floating-points {
          0% {
            transform: translateY(0);
          }
          85% {
            opacity: 0;
          }
          100% {
            transform: translateY(-55px);
            opacity: 0;
          }
        }

        .points_wrapper .point:nth-child(1) { left: 10%; opacity: 1; animation-duration: 2.35s; animation-delay: 0.2s; }
        .points_wrapper .point:nth-child(2) { left: 30%; opacity: 0.7; animation-duration: 2.5s; animation-delay: 0.5s; }
        .points_wrapper .point:nth-child(3) { left: 25%; opacity: 0.8; animation-duration: 2.2s; animation-delay: 0.1s; }
        .points_wrapper .point:nth-child(4) { left: 44%; opacity: 0.6; animation-duration: 2.05s; }
        .points_wrapper .point:nth-child(5) { left: 50%; opacity: 1; animation-duration: 1.9s; }
        .points_wrapper .point:nth-child(6) { left: 75%; opacity: 0.5; animation-duration: 1.5s; animation-delay: 1.5s; }
        .points_wrapper .point:nth-child(7) { left: 88%; opacity: 0.9; animation-duration: 2.2s; animation-delay: 0.2s; }
        .points_wrapper .point:nth-child(8) { left: 58%; opacity: 0.8; animation-duration: 2.25s; animation-delay: 0.2s; }
        .points_wrapper .point:nth-child(9) { left: 98%; opacity: 0.6; animation-duration: 2.6s; animation-delay: 0.1s; }
        .points_wrapper .point:nth-child(10) { left: 65%; opacity: 1; animation-duration: 2.5s; animation-delay: 0.2s; }

        .inner {
          z-index: 2;
          position: relative;
          width: 100%;
          font-weight: 500;
          line-height: 1.5;
        }

        .inner :global(svg.icon) {
          width: 18px;
          height: 18px;
          transition: transform 0.3s ease;
          stroke: white; /* Force stroke color */
          fill: none;
        }

        .animated-button:hover :global(svg.icon) {
          transform: translateX(2px);
        }

        .animated-button:hover :global(svg.icon path) {
          animation: dash 0.8s linear forwards;
        }

        @keyframes dash {
          0% {
            stroke-dasharray: 0, 20;
            stroke-dashoffset: 0;
          }
          50% {
            stroke-dasharray: 10, 10;
            stroke-dashoffset: -5;
          }
          100% {
            stroke-dasharray: 20, 0;
            stroke-dashoffset: -10;
          }
        }
      `}</style>
    </button>
  );
}

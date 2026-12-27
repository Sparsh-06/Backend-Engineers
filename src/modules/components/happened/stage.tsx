import type { Ref } from "react";
import type { Breakage } from "@/data/happened";

export const WIRES = {
  ask: "M108 60H182",
  answer: "M182 69C150 82 140 98 108 98",
  cookie: "M182 72C150 72 146 192 112 192",
};

/** How far along its journey the request is. "done" is the finished picture. */
export type Phase = "tap" | "ask" | "server" | "answer" | "cookie" | "done";

type Props = {
  breakage: Breakage;
  phase: Phase;
  /** The travelling pill, moved by the demo while it plays. */
  moverRef?: Ref<SVGGElement>;
  moverLabel?: string;
  className?: string;
};

const ORANGE = "#ff4d00";

function Cross({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="10" fill={ORANGE} stroke="#eee9e3" strokeWidth="2" />
      <path d="M-3.6-3.6 3.6 3.6M3.6-3.6-3.6 3.6" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Pill({ x, y, label, bad }: { x: number; y: number; label: string; bad?: boolean }) {
  const width = label.length * 5.9 + 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y="-9" width={width} height="18" rx="9" fill={bad ? ORANGE : "#000"} />
      <text y="3.6" textAnchor="middle" fontSize="10" fontWeight="700" fill={bad ? "#000" : "#fff"}>
        {label}
      </text>
    </g>
  );
}

/** Your page, your server and what the browser saved, drawn like the tool draws them. */
export default function Stage({ breakage, phase, moverRef, moverLabel, className }: Props) {
  const { kind, stop, note } = breakage;
  const reached = phase !== "tap" && phase !== "ask";
  const done = phase === "done";
  const serverBad = reached && kind !== "cookie";
  const quiet = { stroke: "#cfc7bd", strokeWidth: 1.4, strokeDasharray: "3 4", fill: "none" };
  const lit = { stroke: "#000", strokeWidth: 1.6, fill: "none" };
  const broken = { stroke: ORANGE, strokeWidth: 1.8, strokeDasharray: "5 4", fill: "none" };

  return (
    <svg viewBox="0 0 360 236" className={className} aria-hidden="true" focusable="false">
      <path d={WIRES.ask} {...(phase === "tap" ? quiet : lit)} />
      <path
        d={WIRES.answer}
        {...(kind === "crash" && (done || phase === "answer")
          ? broken
          : kind === "cookie" && (phase === "answer" || phase === "cookie" || done)
            ? lit
            : quiet)}
      />
      <path d={WIRES.cookie} {...(kind === "cookie" && (phase === "cookie" || done) ? broken : quiet)} />

      {/* Your page */}
      <rect x="12" y="40" width="92" height="76" rx="9" fill="#f7f3ef" stroke="#000" strokeWidth="1.6" />
      <path d="M12 56H104" stroke="#000" strokeWidth="1.6" />
      <circle cx="21" cy="48" r="2" />
      <circle cx="28" cy="48" r="2" />
      <path d="M24 71H72M24 84H90M24 97H58" stroke="#d5cec5" strokeWidth="3" strokeLinecap="round" />
      <text x="58" y="132" textAnchor="middle" fontSize="10.5" fill="#5f5a54">Your page</text>

      {/* What the browser keeps */}
      <path d="M14 162H102V203Q102 211 94 211H22Q14 211 14 203Z" fill="#f7f3ef" stroke="#000" strokeWidth="1.6" />
      <path d="M8 162H108" stroke="#000" strokeWidth="1.6" />
      <text x="58" y="190" textAnchor="middle" fontSize="10" fill="#5f5a54">nothing yet</text>
      <text x="58" y="228" textAnchor="middle" fontSize="10.5" fill="#5f5a54">Saved in browser</text>

      {/* Your server */}
      <text x="267" y="30" textAnchor="middle" fontSize="10.5" fill="#5f5a54">Your server</text>
      <rect
        x="186"
        y="42"
        width="162"
        height="36"
        rx="9"
        fill="#f7f3ef"
        stroke={serverBad ? ORANGE : "#000"}
        strokeWidth={serverBad ? 2.2 : 1.6}
      />
      <circle cx="201" cy="60" r="3.2" fill={serverBad ? ORANGE : reached ? "#000" : "#cfc7bd"} />
      <text x="213" y="64" fontSize="11.5" fontWeight="700">{stop}</text>
      {note && reached && (
        <text x="337" y="64" textAnchor="end" fontSize="10" fill="#5f5a54">{note}</text>
      )}
      {serverBad && <Cross x={347} y={44} />}

      {done && kind === "crash" && <Pill x={139} y={87} label="500" bad />}
      {done && kind === "cookie" && (
        <>
          <Pill x={151} y={128} label="session" bad />
          <Cross x={122} y={190} />
        </>
      )}

      {moverLabel && (
        <g ref={moverRef} transform="translate(108 60)">
          <Pill x={0} y={0} label={moverLabel} bad={moverLabel === "500"} />
        </g>
      )}
    </svg>
  );
}

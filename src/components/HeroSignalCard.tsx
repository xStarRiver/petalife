"use client"

import type { CSSProperties } from "react"

/**
 * Floating "signal" cards that sit on top of the hero artwork.
 *
 * Two coordinate spaces are in play:
 *
 *  - ARTWORK space — the hero image's own pixels (1830x2290). Where a card sits and how
 *    big it is is expressed as a percentage of the artwork, so the cards stay glued to
 *    the artwork at every breakpoint and scale exactly like the image does.
 *  - CARD space — the 550x245 card whose details were measured from the design. The card
 *    body declares `container-type: inline-size`, so the `cqw` values below are relative
 *    to the card itself and every detail (icon, type, radii, glows) scales with it.
 */
const ART_W = 1830
const ART_H = 2290
const CARD_W = 550
const CARD_H = 245

/** a length on the artwork, as a percentage of its width */
const pctX = (px: number) => `${((px / ART_W) * 100).toFixed(4)}%`
/** a length on the artwork, as a percentage of its height */
const pctY = (px: number) => `${((px / ART_H) * 100).toFixed(4)}%`
/** a length on the card design, relative to the card's own width */
const u = (px: number) => `${((px / CARD_W) * 100).toFixed(4)}cqw`

type Tone = "amber" | "violet"

const TONES: Record<
    Tone,
    {
        surface: string
        rim: string
        /** [cool, warm] inset glow colours — light spilling in from the card edges */
        rimInset: [string, string]
        glow: string
        disc: string
        discRing: string
        icon: string
        iconGlow: string
        title: string
        titleGlow: string
        desc: string
    }
> = {
    amber: {
        surface: [
            "radial-gradient(72% 118% at 101% 90%, rgba(255,150,46,0.24) 0%, rgba(255,150,46,0.09) 36%, rgba(255,150,46,0) 64%)",
            "radial-gradient(92% 130% at 12% -8%, rgba(92,136,255,0.20) 0%, rgba(92,136,255,0.05) 52%, rgba(92,136,255,0) 78%)",
            "linear-gradient(102deg, #101B4E 0%, #0B1338 34%, #080D26 62%, #0A0B1D 82%, #141019 100%)",
        ].join(", "),
        rim: "linear-gradient(142deg, rgba(206,222,255,0.42) 0%, rgba(255,255,255,0.07) 26%, rgba(255,196,120,0.30) 68%, rgba(255,168,64,0.55) 100%)",
        rimInset: ["rgba(96,140,255,0.20)", "rgba(255,150,50,0.20)"],
        glow: "rgba(150,180,255,0.30)",
        disc: "radial-gradient(circle at 44% 36%, rgba(255,200,130,0.15) 0%, rgba(238,166,88,0.09) 55%, rgba(226,150,70,0.03) 100%)",
        discRing: "rgba(255,196,120,0.10)",
        icon: "#F9BA5A",
        iconGlow: "rgba(255,190,110,0.40)",
        title: "#F6CE7A",
        titleGlow: "rgba(255,190,110,0.30)",
        desc: "#DEE2EF",
    },
    violet: {
        surface: [
            "radial-gradient(70% 118% at 101% 88%, rgba(168,74,250,0.26) 0%, rgba(158,70,240,0.09) 38%, rgba(150,70,240,0) 66%)",
            "radial-gradient(100% 140% at -6% 108%, rgba(255,138,196,0.13) 0%, rgba(255,138,196,0.04) 48%, rgba(255,138,196,0) 74%)",
            "linear-gradient(104deg, #241C22 0%, #14101F 24%, #100D2A 48%, #110D33 74%, #1B1040 90%, #26144F 100%)",
        ].join(", "),
        rim: "linear-gradient(142deg, rgba(228,206,255,0.40) 0%, rgba(255,255,255,0.06) 26%, rgba(206,140,255,0.30) 66%, rgba(186,92,255,0.55) 100%)",
        rimInset: ["rgba(190,120,255,0.20)", "rgba(255,130,200,0.16)"],
        glow: "rgba(190,190,255,0.28)",
        disc: "radial-gradient(circle at 40% 28%, rgba(216,152,255,0.26) 0%, rgba(152,74,216,0.13) 52%, rgba(96,40,160,0.05) 100%)",
        discRing: "rgba(206,140,250,0.12)",
        icon: "#DB87F9",
        iconGlow: "rgba(206,140,250,0.45)",
        title: "#D8A6FA",
        titleGlow: "rgba(206,140,250,0.30)",
        desc: "#D2CFE3",
    },
}

/**
 * Stool sample container — vector-traced from the app's own analysis screen so the
 * silhouette matches the artwork exactly (outer outline + two interior cut-outs).
 */
const STOOL_GLYPH =
    "M0.67 28.67L0 31L0 46.33L1 48.67L3.83 50.83L52.83 51L55.33 50L58 46.17L57.33 28.83L56.17 27.17L53.17 25.33L44.5 25.17L43 24.17L41.83 19L38.83 16.83L37.5 14.83L36.67 3.17L35.33 1.33L32.33 0L24.83 0.17L21 3.17L20 6.67L20.17 14.67L16.17 18.83L14.83 23.83L13.83 24.83L4.83 25.33L2.33 26.67Z" +
    "M7.67 35L8.17 32.83L9.17 31.83L49.33 31.67L50.67 33.5L50.5 42L49.33 43.33L47.67 43.67L9.83 43.67L7.67 42.17Z" +
    "M26.67 7.83L31.83 7.67L33 8.67L33.17 17.33L33.67 18.83L36.67 21.67L36 24.33L32.83 25L22.17 25.17L20.33 24.17L20.5 21.33L24.33 17.33L25.17 9.5Z"

function StoolIcon() {
    return (
        <svg viewBox="0 0 58.17 51.17" fill="none" aria-hidden="true" className="h-full w-full">
            <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d={STOOL_GLYPH} />
        </svg>
    )
}

/** Vomit log — a rising bar chart. */
function VomitIcon() {
    return (
        <svg viewBox="0 0 42.5 46.5" fill="none" aria-hidden="true" className="h-full w-full">
            <g fill="currentColor">
                <rect x="0" y="22.7" width="9.5" height="23.8" rx="4.75" />
                <rect x="15.95" y="9.5" width="9.5" height="37" rx="4.75" />
                <rect x="32.75" y="0" width="9.5" height="46.5" rx="4.75" />
            </g>
        </svg>
    )
}

export interface HeroSignalCardProps {
    title: string
    description: string
    tone: Tone
    /** box on the artwork, in artwork pixels */
    x: number
    y: number
    width: number
    height: number
    /** float animation */
    duration: number
    delay: number
    /** vertical travel, in card-design pixels (the card is 245 tall) */
    amplitude: number
    tilt: number
}

export function HeroSignalCard({
    title,
    description,
    tone,
    x,
    y,
    width,
    height,
    duration,
    delay,
    amplitude,
    tilt,
}: HeroSignalCardProps) {
    const t = TONES[tone]
    const isStool = tone === "amber"

    return (
        <div
            className="absolute"
            style={{
                left: pctX(x),
                top: pctY(y),
                width: pctX(width),
                height: pctY(height),
            }}
        >
            <div
                className="hero-float h-full w-full"
                style={
                    {
                        "--float-duration": `${duration}s`,
                        "--float-delay": `${delay}s`,
                        "--float-amp": `${((amplitude / CARD_H) * 100).toFixed(3)}%`,
                        "--float-tilt": `${tilt}deg`,
                    } as CSSProperties
                }
            >
                {/* Own container, so every detail below is sized against the card itself */}
                <div className="h-full w-full [container-type:inline-size]">
                    {/* Outer shell paints the rim gradient; the surface is inset by a
                        hairline so only that hairline shows. (A CSS mask would do this in
                        one node, but mask-composite is unreliable across engines.) */}
                    <div
                        className="relative h-full w-full"
                        style={{
                            borderRadius: u(50),
                            background: t.rim,
                            boxShadow: `${u(-4)} ${u(-4)} ${u(46)} ${t.glow}`,
                        }}
                    >
                        <div
                            className="absolute overflow-hidden"
                            style={{
                                inset: u(1.4),
                                borderRadius: u(48.6),
                                background: t.surface,
                                boxShadow: `inset ${u(3)} ${u(3)} ${u(26)} ${t.rimInset[0]}, inset ${u(-3)} ${u(-3)} ${u(26)} ${t.rimInset[1]}`,
                            }}
                        >
                            {/* icon badge */}
                            <div
                                className="absolute flex items-center justify-center rounded-full"
                                style={{
                                    left: u(49),
                                    top: u(49),
                                    width: u(110),
                                    height: u(110),
                                    background: t.disc,
                                    boxShadow: `inset 0 0 0 ${u(1.4)} ${t.discRing}`,
                                }}
                            >
                                <div
                                    style={{
                                        width: u(isStool ? 58.17 : 42.5),
                                        height: u(isStool ? 51.17 : 46.5),
                                        color: t.icon,
                                        filter: `drop-shadow(0 0 ${u(6)} ${t.iconGlow})`,
                                        transform: isStool
                                            ? `translate(${u(-3.67)}, ${u(-0.17)})`
                                            : `translate(${u(-1.6)}, ${u(-0.4)})`,
                                    }}
                                >
                                    {isStool ? <StoolIcon /> : <VomitIcon />}
                                </div>
                            </div>

                            {/* copy — not a heading: this is a snippet of app UI floating on
                                the artwork, and the outline already runs h1 -> h2 -> h3 */}
                            <div className="absolute" style={{ left: u(190), top: u(60), width: u(362) }}>
                                <p
                                    className="font-bold"
                                    style={{
                                        fontSize: u(35),
                                        lineHeight: 1,
                                        color: t.title,
                                        letterSpacing: "-0.01em",
                                        textShadow: `0 0 ${u(14)} ${t.titleGlow}`,
                                    }}
                                >
                                    {title}
                                </p>
                                <p
                                    style={{
                                        marginTop: u(20),
                                        fontSize: u(25),
                                        lineHeight: u(40),
                                        color: t.desc,
                                        letterSpacing: "0.005em",
                                    }}
                                >
                                    {description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

import React, { memo, useId } from "react";

const range = n => Array.from({ length: n }, (_, i) => i);
const palettes = {
  gate: ["#10191f", "#697e80", "#b1d8d3", "#35494e"],
  chamber: ["#161623", "#716b89", "#cec7ed", "#44435b"],
  epic: ["#242325", "#aa8972", "#efd3a2", "#544e48"]
};

// Layered original scenery. No external textures, models, or fonts.
function World({ scene = "gate" }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [dark, mist, light, stone] = palettes[scene];
  const url = key => `url(#${id}${key})`;

  function peaks(n, base, amplitude, phase) {
    const points = range(n + 1).map(i => {
      const x = i * 1440 / n;
      const y = base + amplitude * (
        .40 * Math.sin(i * .49 + phase) +
        .32 * Math.cos(i * .91 - phase) +
        .28 * Math.sin(i * .19)
      );
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M${points.join(" L")} L1440,840 H0 Z`;
  }

  return <svg className="world-svg" viewBox="0 0 1440 840"
    preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id+"sky"} x2=".17" y2="1">
        <stop stopColor={dark}/><stop offset=".55" stopColor={mist}/>
        <stop offset="1" stopColor={dark}/>
      </linearGradient>
      <radialGradient id={id+"light"}>
        <stop stopColor={light} stopOpacity=".8"/><stop offset="1" stopColor={light} stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={id+"wall"} x2="1" y2=".25">
        <stop stopColor={dark}/><stop offset=".68" stopColor={stone}/><stop offset="1" stopColor={mist}/>
      </linearGradient>
      <linearGradient id={id+"floor"} x2=".2" y2="1">
        <stop stopColor={mist}/><stop offset=".52" stopColor={stone}/><stop offset="1" stopColor={dark}/>
      </linearGradient>
      <pattern id={id+"grain"} width="91" height="87" patternUnits="userSpaceOnUse">
        {range(65).map(i => <circle key={i} cx={(i*37)%91} cy={(i*29+i*i)%87}
          r={i%3===0?1:.55} fill="#eff6eb" opacity=".18"/>)}
      </pattern>
    </defs>
    <rect width="1440" height="840" fill={url("sky")}/>
    <ellipse cx="1000" cy="357" rx="480" ry="290" fill={url("light")}/>
    <circle cx="1010" cy={scene==="epic"?295:343} r={scene==="epic"?74:32}
      fill={light} opacity=".76"/>
    {[0,1,2,3].map(i => <path key={i} d={peaks(65, 428+i*44, 110-i*8, i*2)}
      fill={i%2?stone:dark} opacity={.19+i*.13}/>)}

    {scene==="gate" && <g>
      {/* The gate is drawn as separate front, side, and bevel faces. */}
      <path d="M767 607 832 191 1043 100 1080 119 865 219 812 610Z" fill={url("wall")}/>
      <path d="M832 191 1043 100 1037 113 844 201Z" fill={light}/>
      <path d="M865 219 1080 119 1064 178 898 252 857 594 812 610Z" fill={dark}/>
      <path d="M1043 100 1080 119 1135 591 1084 580 1047 180 1064 178Z" fill={url("wall")}/>
      <path d="M1080 119 1093 129 1150 589 1135 591Z" fill={light} opacity=".7"/>
      {range(15).map(i=><path key={i} d={`M${849-i*3.1} ${222+i*24}l15 -7`}
        stroke={light} opacity=".3"/>)}
      <path d="M724 616 1029 538 1203 603 929 708Z" fill={mist}/>
      <path d="M724 616 929 708 929 731 724 631Z" fill={stone}/>
      <path d="M929 708 1203 603 1203 618 929 731Z" fill={dark}/>
      <path d="M940 702 1096 643 1310 840 1019 840Z" fill={url("floor")}/>
      {range(9).map(i=><path key={i} d={`M${943+i*8} ${705+i*14}l${151+i*10} -56`}
        stroke={dark} opacity=".4"/>)}
    </g>}

    {scene==="chamber" && <g>
      {range(6).map(i=><g key={i} transform={`translate(${997-i*21} ${464-i*4}) scale(${.24+i*.19})`}>
        <path d="M-224 147 -144-169 103-209 192 109 162 121 80-164-119-134-188 153Z"
          fill={url("wall")} stroke={mist} strokeWidth="2"/>
        <path d="M-144-169 103-209 99-199-141-158Z" fill={light}/>
      </g>)}
      <path d="M976 538 1021 533 1280 840 774 840Z" fill={url("floor")}/>
      <path d="M998 545 1020 840" stroke={light} strokeWidth="3"/>
    </g>}

    {scene==="epic" && <g>
      <path d="M0 683 209 584 347 614 486 528 621 570 803 502 949 531 1104 481 1245 507 1440 441V840H0Z" fill="#333c39"/>
      <path d="M521 840Q1245 695 906 639T1098 550Q977 601 1065 639T808 840Z" fill={mist}/>
      {range(55).map(i=>{
        const x=1090+(i*79)%395, y=610+((i*43)%160);
        return <path key={i} d={`M${x} ${y}q-8 -48 2 -72m-2 24q-20 -27 -32 -23m33 12q17 -26 28 -26`}
          fill="none" stroke={dark} strokeWidth={2+i%4}/>;
      })}
    </g>}
    <path d="M0 658 171 594 243 630 310 621 440 703 546 715 664 840H0Z" fill={dark}/>
    <path d="M1195 840 1290 731 1352 711 1440 631V840Z" fill={dark}/>
    <rect width="1440" height="840" fill={url("grain")} opacity=".55"/>
    {range(18).map(i=><circle key={i} className={i%4===0?"dust":""}
      cx={580+(i*137)%780} cy={154+(i*67)%470} r={i%3===0?1.8:1}
      fill={light} opacity=".55" style={{animationDelay:`-${i}s`}}/>)}
  </svg>;
}

export default memo(World);

<template>
<figure class="hp429-scene" :data-theme="theme" data-hamster-scene ref="root">
    <div class="hp429-window"><svg class="hp429-art" viewBox="0 0 1200 720" role="img" aria-labelledby="hp429-title hp429-desc" xmlns="http://www.w3.org/2000/svg">
  <title id="hp429-title">仓鼠与搬不完的包裹山</title>
  <desc id="hp429-desc">镜头先近距离看一只使尽力气推箱子的仓鼠：它拼命蹬腿，身体发抖，额头冒汗，但每一步都把箱子向前推进。镜头逐渐拉远，露出远高于仓鼠的巨大包裹山。仓鼠把箱子推出左右两侧的画面，后续工人从山脚后接着搬运。包裹从画面上方不断落下，碰到箱堆后沿两侧滑出画面。</desc>
  <defs>
    <linearGradient id="hp429-sky" x2=".3" y2="1"><stop stop-color="var(--hp-sky-top)"/><stop offset="1" stop-color="var(--hp-sky)"/></linearGradient>
    <linearGradient id="hp429-wood" x2=".9" y2=".2"><stop stop-color="#d6b17e"/><stop offset="1" stop-color="#b98e64"/></linearGradient>
    <linearGradient id="hp429-shade" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#665239" stop-opacity=".23"/><stop offset="1" stop-color="#665239" stop-opacity=".09"/></linearGradient>
    <g id="hp429-box-shadow">
      <path d="M-29-5 15-12 37-4 54 10 10 17-12 9Z" fill="url(#hp429-shade)"/>
      <path d="M-29-5 15-12 32 2-12 9Z" fill="#584833" stroke="#584833" stroke-width="1.5" stroke-linejoin="round" opacity=".32"/>
    </g>
    <g id="hp429-grounded-parcel"><use href="#hp429-box-shadow"/><use href="#hp429-parcel"/></g>
    <path id="hp429-worker-shade" d="M-47 7Q-42 4-20 5L24 5Q41 4 56 9L87 15 113 22Q102 27 84 24L51 19 12 15-28 11Z" fill="url(#hp429-shade)"/>
    <path id="hp429-drop-shade" d="M-24-5 14-12 38-4 48 4 8 11-13 5Z" fill="#69583d" fill-opacity=".23"/>
    <clipPath id="hp429-frame"><path d="M35 83Q33 43 78 39L1097 24Q1153 24 1158 77L1180 602Q1182 652 1133 659L91 688Q37 688 34 636Z"/></clipPath>
    <pattern id="hp429-grain" width="41" height="37" patternUnits="userSpaceOnUse"><path d="M4 6h1m15 11h1m13-9h.7M9 29h1m26 3h.8" stroke="#5e472e" stroke-opacity=".11" stroke-width="1"/><path d="M8 11l3-1m13 16 3-1m-4-23 2-1" stroke="#fff8e5" stroke-opacity=".22" stroke-width=".7"/></pattern>
    <g id="hp429-pine"><path d="M0-130-37-66-25-68-50-22-29-28-62 27H58L29-26 49-20 22-68 35-63Z" fill="currentColor"/><path d="M0-130V27H58L29-26 49-20 22-68 35-63Z" fill="#fff8e0" opacity=".09"/><path d="M-3 20h7v29h-7Z" fill="currentColor"/></g>
    <g id="hp429-leaf"><path d="M0 0C-35-5-47-29-31-48-5-45 8-21 0 0Z" fill="currentColor"/><path d="M0 0-28-40" stroke="#f8e7ba" stroke-width="1.1" opacity=".5"/></g>
    <g id="hp429-parcel"><path d="M-29-45 14-51 32-39-12-32Z" fill="var(--parcel-top,#e7c38b)"/><path d="M-29-45-12-32-12 9-29-5Z" fill="var(--parcel-side,#b58b5e)"/><path d="M-12-32 32-39 32 2-12 9Z" fill="var(--parcel-front,#cea36e)"/><path d="m-10-48 8-1 17 12-8 1Z" fill="#f7dfad"/><path d="M7-36 15-37V4L7 5Z" fill="var(--parcel-tape,#eed29f)"/><path d="m-8-29 12-2m14-2 10-2M-9 5 16 1" fill="none" stroke="#f1d09a" stroke-width="1" opacity=".65"/><path d="M-3-23 19-26 19-13-3-10Z" fill="#f3e4bf"/><path d="m0-20 8 4 8-7" fill="none" stroke="#b39c75" stroke-width="1.3" stroke-linejoin="round"/><path d="m23-7 4-.6m-4 3 4-.6" stroke="#a97e52" stroke-width="1"/></g>
  </defs>

  <path d="M46 97Q42 57 89 53L1108 38Q1165 37 1169 91L1188 616Q1190 665 1142 672L99 701Q46 701 44 649Z" fill="var(--hp-paper-shadow)"/>
  <g clip-path="url(#hp429-frame)">
    <path d="M-200-400H1650V1200H-200Z" fill="url(#hp429-sky)"/>
    <g data-part="camera">
      <circle cx="218" cy="158" r="44" fill="var(--hp-sun)"/>
      <path d="M-300 344 39 222 232 282 380 234 555 309 725 249 974 326 1160 252 1500 331V1000H-300Z" fill="var(--hp-mountain-far)"/>
      <path d="m39 222 193 60-84-12-73-20-100 60Z" fill="var(--hp-mountain-fold)"/>
      <path d="M-300 411 139 335 295 377 471 311 674 368 904 342 1198 391 1500 332V1000H-300Z" fill="var(--hp-mountain-near)"/>
      <g color="var(--hp-pine)" opacity=".6"><use href="#hp429-pine" transform="translate(1127 448) scale(.65)"/><use href="#hp429-pine" transform="translate(1206 439) scale(.92)"/><use href="#hp429-pine" transform="translate(48 463) scale(.48)"/></g>
      <path d="M-300 514Q112 418 364 470T933 463Q1190 436 1600 481V1100H-300Z" fill="var(--hp-ground-back)"/>
      <path d="M-300 579Q84 475 335 514T954 505Q1266 481 1600 539V1100H-300Z" fill="var(--hp-ground)"/>
      <path d="M-300 645Q143 551 434 567T1120 551L1600 617V765H-300Z" fill="var(--hp-path-edge)"/>
      <path d="M-300 624Q143 538 434 553T1120 538L1600 602V742H-300Z" fill="var(--hp-path)"/>
      <path d="M-70 640Q103 603 292 603m-67 35 75-4m790 15 120 5m-196-24 71 4m-632 51 145-3" stroke="var(--hp-path-light)" stroke-width="2" fill="none" opacity=".6"/>
      <!-- Small fence and a complete tree, both behind the running lane. -->
      <g fill="#b09c73"><path d="m98 412 9-10 10 10 1 73-17 4Zm79-11 8-9 10 10 1 72-17 3Zm83-3 9-9 10 10-1 68-17 2Z"/><path d="m89 425 202-16v11L89 439Zm3 32 199-16v10L92 470Z"/></g>
      <g>
        <path d="m154 241 40-4 6 99 38-37 15 8-51 58-4 111-48 4 18-39 4-79-34-36-32-12 4-16 43 17 17 18Z" fill="#aa8059"/>
        <path d="m175 247 19-10 6 99 38-37 15 8-51 58-4 111-22 2 11-47-3-94Z" fill="#896c4d"/>
        <path d="m172 366 3 55m-8 25-7 23m31-128 27-26" stroke="#dfbd86" stroke-width="1.5" fill="none" opacity=".6"/>
        <path d="m63 211 43-66 91-15 74 48 16 77-55 53-120-12-53-40Z" fill="var(--hp-leaf-dark)"/>
        <path d="m63 211 43-66 91-15-27 88-58 78-53-40Z" fill="var(--hp-leaf-mid)"/>
        <path d="m197 130 74 48 16 77-117-37Z" fill="var(--hp-leaf-light)"/>
        <path d="m94 243 54-56 77 19 53 50-21 61-91 13-72-31Z" fill="var(--hp-leaf-mid)"/>
        <path d="m148 187 18 72 91 58 21-61-53-50Z" fill="var(--hp-leaf-light)"/>
        <path d="m94 243 72 16 91 58-91 13-72-31Z" fill="var(--hp-leaf-fold)"/>
        <path d="m106 145 64 73m-22-31 18 72 91 58" fill="none" stroke="#f7e5ae" stroke-width="1.3" opacity=".38"/>
      </g>

      <path d="M304 612 350 598 992 599 1049 616 1061 633 1036 650 1044 660 988 675 970 691 934 696 878 684 813 680 737 665 675 661 595 647 526 642 437 629 367 625Z" fill="url(#hp429-shade)" opacity=".62"/>
      <g data-part="drop-ground-shadows"></g>
      <g data-part="sky-parcels"></g>
      <g data-part="hero-box" transform="translate(1146 601) scale(1.32)"><use href="#hp429-grounded-parcel"/></g>
      <g data-part="left-box" transform="translate(200 603) scale(1.1)"><use href="#hp429-grounded-parcel"/></g>
      <g data-part="skid-dust" fill="#f2dfb6"></g>
      <g data-part="push-workers"></g>
      <g data-part="sweat" fill="#81aab1"></g>
      <g data-part="pile-back"><g data-part="pile-back-boxes">
<g data-pile-rock="0" data-surface-x="649.311" data-surface-y="106.272"><use data-pile-box="98" href="#hp429-parcel" transform="translate(691 162) rotate(-4) scale(1.30)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/></g>
<use data-pile-box="99" href="#hp429-parcel" transform="translate(737 173) rotate(6) scale(1.15)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="95" href="#hp429-parcel" transform="translate(704 182) rotate(7) scale(1.05)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="97" href="#hp429-parcel" transform="translate(785 193) rotate(8) scale(1.08)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="94" href="#hp429-parcel" transform="translate(655 195) rotate(-6) scale(1.12)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="96" href="#hp429-parcel" transform="translate(751 198) rotate(-4) scale(1.21)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="90" href="#hp429-parcel" transform="translate(669 221) rotate(-5) scale(1.04)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="92" href="#hp429-parcel" transform="translate(767 225) rotate(-8) scale(1.10)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="89" href="#hp429-parcel" transform="translate(621 236) rotate(6) scale(1.12)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="93" href="#hp429-parcel" transform="translate(798 238) rotate(4) scale(1.12)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="91" href="#hp429-parcel" transform="translate(718 241) rotate(7) scale(1.30)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="84" href="#hp429-parcel" transform="translate(636 264) rotate(5) scale(1.02)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="86" href="#hp429-parcel" transform="translate(739 268) rotate(8) scale(1.15)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<g data-pile-rock="2" data-surface-x="858.215" data-surface-y="237.145"><use data-pile-box="88" href="#hp429-parcel" transform="translate(819 272) rotate(9) scale(1.04)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/></g>
<g data-pile-rock="1" data-surface-x="543.935" data-surface-y="230.111"><use data-pile-box="83" href="#hp429-parcel" transform="translate(583 277) rotate(-7) scale(1.14)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/></g>
<use data-pile-box="87" href="#hp429-parcel" transform="translate(791 280) rotate(-6) scale(1.27)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="85" href="#hp429-parcel" transform="translate(687 281) rotate(-4) scale(1.31)" style="--parcel-top:#b9c4c3;--parcel-side:#80918f;--parcel-front:#a0b1ad;--parcel-tape:#d7dace"/>
<use data-pile-box="77" href="#hp429-parcel" transform="translate(601 305) rotate(-5) scale(1.03)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="81" href="#hp429-parcel" transform="translate(805 308) rotate(7) scale(1.05)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="79" href="#hp429-parcel" transform="translate(703 310) rotate(-8) scale(1.13)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="76" href="#hp429-parcel" transform="translate(550 320) rotate(7) scale(1.15)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="82" href="#hp429-parcel" transform="translate(842 323) rotate(-6) scale(1.13)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="78" href="#hp429-parcel" transform="translate(652 326) rotate(6) scale(1.32)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="80" href="#hp429-parcel" transform="translate(754 328) rotate(4) scale(1.30)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="69" href="#hp429-parcel" transform="translate(568 345) rotate(7) scale(1.02)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="73" href="#hp429-parcel" transform="translate(778 347) rotate(5) scale(1.06)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="71" href="#hp429-parcel" transform="translate(673 351) rotate(9) scale(1.14)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="75" href="#hp429-parcel" transform="translate(863 357) rotate(6) scale(1.07)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="68" href="#hp429-parcel" transform="translate(516 360) rotate(-6) scale(1.16)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="74" href="#hp429-parcel" transform="translate(830 362) rotate(-8) scale(1.24)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="70" href="#hp429-parcel" transform="translate(620 364) rotate(-4) scale(1.32)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="72" href="#hp429-parcel" transform="translate(727 365) rotate(-7) scale(1.30)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="64" href="#hp429-parcel" transform="translate(747 390) rotate(7) scale(1.06)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="60" href="#hp429-parcel" transform="translate(537 391) rotate(-5) scale(1.04)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="62" href="#hp429-parcel" transform="translate(644 395) rotate(-8) scale(1.12)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="66" href="#hp429-parcel" transform="translate(848 398) rotate(5) scale(1.11)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<g data-pile-rock="3" data-surface-x="455.300" data-surface-y="350.542"><use data-pile-box="59" href="#hp429-parcel" transform="translate(480 404) rotate(8) scale(1.10)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/></g>
<use data-pile-box="63" href="#hp429-parcel" transform="translate(697 407) rotate(4) scale(1.29)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="67" href="#hp429-parcel" transform="translate(886 407) rotate(-9) scale(1.09)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="61" href="#hp429-parcel" transform="translate(589 410) rotate(6) scale(1.30)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="65" href="#hp429-parcel" transform="translate(797 411) rotate(-6) scale(1.34)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="50" href="#hp429-parcel" transform="translate(504 432) rotate(6) scale(1.03)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="54" href="#hp429-parcel" transform="translate(715 434) rotate(7) scale(1.08)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="56" href="#hp429-parcel" transform="translate(817 437) rotate(5) scale(1.11)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="52" href="#hp429-parcel" transform="translate(609 438) rotate(8) scale(1.15)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<g data-pile-rock="4" data-surface-x="953.724" data-surface-y="406.805"><use data-pile-box="58" href="#hp429-parcel" transform="translate(913 443) rotate(9) scale(1.08)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/></g>
<use data-pile-box="49" href="#hp429-parcel" transform="translate(454 446) rotate(-7) scale(1.14)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="55" href="#hp429-parcel" transform="translate(767 448) rotate(-8) scale(1.27)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="51" href="#hp429-parcel" transform="translate(558 450) rotate(-4) scale(1.31)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="57" href="#hp429-parcel" transform="translate(865 451) rotate(-6) scale(1.24)" style="--parcel-top:#b9c4c3;--parcel-side:#80918f;--parcel-front:#a0b1ad;--parcel-tape:#d7dace"/>
<use data-pile-box="53" href="#hp429-parcel" transform="translate(663 452) rotate(-5) scale(1.32)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="39" href="#hp429-parcel" transform="translate(471 474) rotate(-5) scale(1.05)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="47" href="#hp429-parcel" transform="translate(887 475) rotate(5) scale(1.06)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="43" href="#hp429-parcel" transform="translate(680 477) rotate(9) scale(1.09)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="41" href="#hp429-parcel" transform="translate(576 479) rotate(-8) scale(1.16)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="45" href="#hp429-parcel" transform="translate(786 480) rotate(7) scale(1.15)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="38" href="#hp429-parcel" transform="translate(422 487) rotate(7) scale(1.18)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="46" href="#hp429-parcel" transform="translate(837 489) rotate(-6) scale(1.23)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="48" href="#hp429-parcel" transform="translate(937 490) rotate(-8) scale(1.10)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="40" href="#hp429-parcel" transform="translate(522 491) rotate(4) scale(1.32)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="44" href="#hp429-parcel" transform="translate(733 493) rotate(-5) scale(1.34)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="42" href="#hp429-parcel" transform="translate(627 495) rotate(6) scale(1.29)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="27" href="#hp429-parcel" transform="translate(441 514) rotate(7) scale(1.04)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="36" href="#hp429-parcel" transform="translate(882 516) rotate(-9) scale(1.08)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="33" href="#hp429-parcel" transform="translate(734 518) rotate(8) scale(1.06)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="31" href="#hp429-parcel" transform="translate(637 519) rotate(-7) scale(1.10)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="29" href="#hp429-parcel" transform="translate(538 521) rotate(4) scale(1.17)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="35" href="#hp429-parcel" transform="translate(832 525) rotate(7) scale(1.21)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="26" href="#hp429-parcel" transform="translate(392 528) rotate(-5) scale(1.14)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="37" href="#hp429-parcel" transform="translate(933 530) rotate(5) scale(1.17)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="28" href="#hp429-parcel" transform="translate(490 531) rotate(-8) scale(1.29)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="32" href="#hp429-parcel" transform="translate(685 532) rotate(5) scale(1.28)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="30" href="#hp429-parcel" transform="translate(587 534) rotate(6) scale(1.31)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="34" href="#hp429-parcel" transform="translate(783 536) rotate(-4) scale(1.34)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="14" href="#hp429-parcel" transform="translate(418 557) rotate(-6) scale(1.04)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="18" href="#hp429-parcel" transform="translate(626 558) rotate(9) scale(1.08)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="22" href="#hp429-parcel" transform="translate(832 560) rotate(6) scale(1.10)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="20" href="#hp429-parcel" transform="translate(730 563) rotate(7) scale(1.15)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="16" href="#hp429-parcel" transform="translate(522 564) rotate(-8) scale(1.16)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="24" href="#hp429-parcel" transform="translate(935 566) rotate(4) scale(1.12)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="13" href="#hp429-parcel" transform="translate(366 568) rotate(7) scale(1.12)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="25" href="#hp429-parcel" transform="translate(988 570) rotate(-8) scale(1.08)" style="--parcel-top:#b9c4c3;--parcel-side:#80918f;--parcel-front:#a0b1ad;--parcel-tape:#d7dace"/>
<use data-pile-box="17" href="#hp429-parcel" transform="translate(574 571) rotate(4) scale(1.27)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="21" href="#hp429-parcel" transform="translate(782 572) rotate(-4) scale(1.30)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="15" href="#hp429-parcel" transform="translate(471 574) rotate(5) scale(1.31)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="23" href="#hp429-parcel" transform="translate(884 575) rotate(-7) scale(1.32)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="19" href="#hp429-parcel" transform="translate(679 576) rotate(-5) scale(1.34)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="4" href="#hp429-grounded-parcel" transform="translate(559 606) rotate(-8) scale(1.30)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="10" href="#hp429-grounded-parcel" transform="translate(894 607) rotate(-7) scale(1.32)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="5" href="#hp429-grounded-parcel" transform="translate(616 609) rotate(5) scale(1.25)" style="--parcel-top:#bac5a4;--parcel-side:#7f9279;--parcel-front:#a2b28f;--parcel-tape:#d4d9bb"/>
<use data-pile-box="11" href="#hp429-grounded-parcel" transform="translate(949 609) rotate(6) scale(1.12)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="0" href="#hp429-grounded-parcel" transform="translate(337 610) rotate(-4) scale(1.10)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
<use data-pile-box="6" href="#hp429-grounded-parcel" transform="translate(672 610) rotate(-3) scale(1.34)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="12" href="#hp429-grounded-parcel" transform="translate(1005 612) rotate(-3) scale(1.04)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
</g></g>
      <g data-part="pile-front"><g data-part="pile-front-boxes">
<use data-pile-box="1" href="#hp429-grounded-parcel" transform="translate(395 620) rotate(-2) scale(1.18)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="3" href="#hp429-grounded-parcel" transform="translate(508 621) rotate(-1) scale(1.26)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="7" href="#hp429-grounded-parcel" transform="translate(747 618) rotate(1) scale(1.21)" style="--parcel-top:#dfb17a;--parcel-side:#a77d58;--parcel-front:#c18f5e;--parcel-tape:#e8c999"/>
<use data-pile-box="9" href="#hp429-grounded-parcel" transform="translate(858 621) rotate(1) scale(1.17)" style="--parcel-top:#e6be82;--parcel-side:#ae8055;--parcel-front:#c89b62;--parcel-tape:#edd3a5"/>
<use data-pile-box="2" href="#hp429-grounded-parcel" transform="translate(453 624) rotate(1) scale(1.25)" style="--parcel-top:#edcf99;--parcel-side:#b99466;--parcel-front:#d9b77c;--parcel-tape:#f3deb1"/>
<use data-pile-box="8" href="#hp429-grounded-parcel" transform="translate(802 624) rotate(-2) scale(1.29)" style="--parcel-top:#e7c38b;--parcel-side:#b58b5e;--parcel-front:#cea36e;--parcel-tape:#eed29f"/>
</g></g>
      <image :href="pileContactShade" x="300" y="90" width="750" height="545"/>
      <g data-part="impact-dust" fill="#f2d8a6"></g>
      <g data-part="actors"><g data-actor="0" style="--ham-fur:#c89a60;--ham-light:#e3bb82;--ham-shade:#aa784c" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="1" style="--ham-fur:#aaa998;--ham-light:#cfceb8;--ham-shade:#868b7d" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="2" style="--ham-fur:#ddc799;--ham-light:#f0dfb8;--ham-shade:#b9a37b" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="3" style="--ham-fur:#c89a60;--ham-light:#e3bb82;--ham-shade:#aa784c" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="4" style="--ham-fur:#aaa998;--ham-light:#cfceb8;--ham-shade:#868b7d" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="5" style="--ham-fur:#ddc799;--ham-light:#f0dfb8;--ham-shade:#b9a37b" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="6" style="--ham-fur:#c89a60;--ham-light:#e3bb82;--ham-shade:#aa784c" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="7" style="--ham-fur:#aaa998;--ham-light:#cfceb8;--ham-shade:#868b7d" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g>
<g data-actor="8" style="--ham-fur:#ddc799;--ham-light:#f0dfb8;--ham-shade:#b9a37b" transform="translate(-300 540)">
<g class="hamster-shape">
  <g class="ham-foot-back">
    <path d="M-45-9Q-34-13-25-6L-20-1-12 1Q-8 4-14 7L-42 7Q-50 5-49 1Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-43-4-27-5-21 0-14 2-19 4-41 3Z" fill="#dcb58a"/>
    <path d="m-23 2 1 3m-7-3 1 3" fill="none" stroke="#9c7355" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-foot-front">
    <path d="M14-8Q23-13 31-6L33-1 45 1Q51 4 45 7H18Q10 5 11 1Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M16-4Q23-7 29-2L31 1 42 3 38 5H19L14 3Z" fill="#ebc99a"/>
    <path d="m33 3 1 3m-7-3 1 3" fill="none" stroke="#ab805b" stroke-width="1" stroke-linecap="round" opacity=".6"/>
  </g>
  <g class="ham-bob">
    <path d="M-39-79Q-58-66-61-43L-58-20Q-52-5-32-2L-6 1Q18 1 34-12L44-36Q44-58 28-75L0-88Z" fill="var(--ham-fur,#c89a60)"/>
    <path d="M-39-79-50-56-51-32-41-12-21-3-32-2Q-52-5-58-20L-61-43Q-58-66-39-79Z" fill="var(--ham-shade,#aa784c)"/>
    <path d="M-39-79Q-20-91 0-88L22-77-1-72-27-61-50-56Z" fill="var(--ham-light,#e3bb82)"/>
    <path d="M-2-68Q22-72 34-51L38-30Q33-11 16-6L-3-5Q-19-12-23-28L-20-50Z" fill="#f4ddb0"/>
    <path d="M-20-50-15-27-3-13 16-6-3-5Q-19-12-23-28Z" fill="#e7c792"/>
    <path d="m-45-36 3 9m5-16 2 6m16-28 7-3" fill="none" stroke="#f1d19e" stroke-width="1.2" stroke-linecap="round" opacity=".52"/>
    <path d="M26-65Q34-65 39-57L49-52 48-46Q37-44 31-49L23-56Z" fill="var(--ham-shade,#aa784c)"/>
    <g class="ham-head">
      <path d="M29-106Q27-119 38-122 48-125 53-116L52-103 43-97Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-108Q33-116 40-118 47-119 49-113L47-104Z" fill="#d7a68c"/>
      <path d="M-28-99Q-40-108-32-120-27-128-16-125-3-123-1-111L-7-99Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-31-112Q-30-121-22-121-12-122-7-112L-11-104-23-104Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-27-111Q-27-117-21-117-14-117-11-111L-13-105-23-106Z" fill="#d5a18a"/>
      <path d="M-21-104Q-4-118 17-112L37-105Q54-97 57-82L60-65Q57-48 41-43L12-41Q-9-41-25-52-39-60-38-76L-33-94Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M-21-104Q-4-118 17-112L37-105 45-96 21-99 2-103-16-96-33-78-33-94Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M-33-94-27-78-30-64-20-53-3-47 12-41Q-9-41-25-52-39-60-38-76Z" fill="var(--ham-shade,#aa784c)"/>
      <path d="M35-78Q45-86 53-80L58-70Q66-65 62-55L53-47 39-47 30-57Z" fill="#f0d4a4"/>
      <path d="M1-78Q14-85 25-76L36-67 44-62Q42-45 27-41L5-40Q-13-40-22-51-28-59-21-69L-12-74Z" fill="#f6e1b7"/>
      <path d="M-21-69-17-56-6-48 12-44 27-41 5-40Q-13-40-22-51-28-59-21-69Z" fill="#eacb99"/>
      <path d="M23-77Q31-82 39-77L48-72 46-66 34-62 24-66Z" fill="#f8e5c0"/>
      <path d="M42-76Q47-80 52-76L50-71Q47-68 44-72Z" fill="#9a6b5d"/>
      <path d="m44-76 5 0" fill="none" stroke="#c18d78" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M47-69 46-65Q43-62 39-64" fill="none" stroke="#ac8562" stroke-width="1.2" stroke-linecap="round"/>
      <g class="ham-eye">
        <ellipse cx="10" cy="-88" rx="3.5" ry="4.3" fill="#49382f"/>
        <circle cx="11" cy="-89.3" r="1.1" fill="#fff4d8"/>
      </g>
      <g class="ham-eye">
        <ellipse cx="40.5" cy="-88" rx="2.7" ry="3.6" fill="#49382f"/>
        <circle cx="41.2" cy="-89" r=".8" fill="#fff4d8"/>
      </g>
      <path d="m5-97 7-1m25 1 5 1" fill="none" stroke="#a4774e" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
      <path d="m-6-64 5 1m-3-6 3 1m54 9 4-1" fill="none" stroke="#c1a179" stroke-width="1" stroke-linecap="round" opacity=".6"/>
      <path d="m-13-94 6-4m16-7 7 1" fill="none" stroke="#f6d6a2" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
    </g>
    <g class="ham-cargo"><use href="#hp429-parcel" transform="translate(53 -31) scale(.92)"/></g>
    <g class="ham-paw">
      <path d="M17-57Q24-64 31-58L39-51 46-56Q51-60 55-56L58-50Q56-44 49-43L38-40Q29-40 24-45Z" fill="var(--ham-fur,#c89a60)"/>
      <path d="M19-57Q25-61 30-56L38-48 32-44 25-48Z" fill="var(--ham-light,#e3bb82)"/>
      <path d="M39-51 46-56Q51-60 55-56L58-50Q56-45 50-45L41-43 37-46Z" fill="#e8c18e"/>
      <path d="m46-52 2 4m3-5 2 3" fill="none" stroke="#b58b60" stroke-width="1" stroke-linecap="round" opacity=".75"/>
    </g>
  </g>
</g>
</g></g>
      <path d="M-220 744Q-6 666 143 692L339 749 1500 740V1100H-220Z" fill="var(--hp-foreground)"/>
      <g color="var(--hp-leaf-mid)"><use href="#hp429-leaf" transform="translate(104 688) rotate(28) scale(.75)"/><use href="#hp429-leaf" transform="translate(119 698) rotate(82) scale(.64)"/></g>
      <g color="var(--hp-foreground)"><use href="#hp429-leaf" transform="translate(1142 678) rotate(-10) scale(.65)"/><use href="#hp429-leaf" transform="translate(1156 686) rotate(55) scale(.8)"/></g>
      <path d="M-300-400H1650V1200H-300Z" fill="url(#hp429-grain)" pointer-events="none"/>
    </g>
    <path d="M43 90 46 630Q46 665 91 668" stroke="#fff8df" stroke-width="2" opacity=".4" fill="none"/>
  </g>
</svg></div>
  </figure>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { parcelGravity, traceParcel } from './parcel-motion'
import { shadowStamp } from './parcel-shadow'
import pileContactShade from './hamster-429-pile-shade.svg'

const props = defineProps<{ theme: 'light' | 'dark'; motion: 'full' | 'reduced' | 'none'; paused: boolean }>()
const uid = `hp429-${useId()}-`
const root = ref<HTMLElement>()
let player: ReturnType<typeof mountHamster429> | undefined

onMounted(() => {
  if (!root.value) return
  player = mountHamster429(root.value, uid, props.motion !== 'full')
  player.setPaused(props.paused)
})
watch(() => props.motion, motion => player?.setReducedMotion(motion !== 'full'))
watch(() => props.paused, paused => player?.setPaused(paused))
defineExpose({ replay: () => player?.replay() })
onBeforeUnmount(() => {
  player?.destroy()
  player = undefined
})

/** A shared timeline for the worker close-up, mountain reveal and falling parcels. */
function findElement<T extends Element>(root: Element, selector: string): T {
  const element = root.querySelector<T>(selector)
  if (!element) throw new Error(`Missing hamster scene element: ${selector}`)
  return element
}

function mountHamster429(scene: HTMLElement, unique: string, reducedMotion: boolean) {
  const svg = findElement<SVGSVGElement>(scene, '.hp429-art')
  const ns = 'http://www.w3.org/2000/svg'
  const ids = new Map<string, string>()
  svg.querySelectorAll<SVGElement>('[id]').forEach(el => { const old = el.id; ids.set(old, unique + old); el.id = unique + old; });
  svg.querySelectorAll('*').forEach(el => {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name === 'id') continue;
      let value = attr.value.replace(/url\(#([^)]*)\)/g, (match, id) => ids.has(id) ? 'url(#' + ids.get(id) + ')' : match);
      if ((attr.name === 'href' || attr.name === 'xlink:href') && value.startsWith('#')) value = '#' + (ids.get(value.slice(1)) || value.slice(1));
      if (attr.name === 'aria-labelledby') value = value.split(' ').map(id => ids.get(id) || id).join(' ');
      if (value !== attr.value) el.setAttribute(attr.name, value);
    }
  });
  svg.setAttribute('aria-labelledby', ['hp429-title', 'hp429-desc'].map(id => ids.get(id)).join(' '));
  const part = (name: string) => findElement<SVGElement>(svg, `[data-part="${name}"]`)
  const camera = part('camera'), sky = part('sky-parcels'), sweat = part('sweat');
  const heroBox = part('hero-box'), leftBox = part('left-box');
  const impactDust = part('impact-dust'), skidDust = part('skid-dust');
  const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = (x: number) => { const v = clamp(x); return v * v * (3 - 2 * v); };
  const lerp = (a: number, b: number, x: number) => a + (b - a) * x, mod = (n: number, m: number) => ((n % m) + m) % m;
  const set = (el: SVGElement, transform: string) => el.setAttribute('transform', transform);
  const create = <T extends keyof SVGElementTagNameMap>(name: T, attrs: Record<string, string | number>, parent: SVGElement) => {
    const el = document.createElementNS(ns, name);
    for (const [key,value] of Object.entries(attrs)) el.setAttribute(key, String(value));
    parent.appendChild(el); return el;
  };
  const parcelRef = '#' + ids.get('hp429-parcel');
  const groundShadows = part('drop-ground-shadows');
  const surfaces = Array.from(svg.querySelectorAll<SVGGElement>('[data-pile-rock]'), rock => {
    const x = Number(rock.dataset.surfaceX), y = Number(rock.dataset.surfaceY);
    const shade = create('path', {
      d: x < 700 ? 'M-29-45-10-48 3-40-15-34Z' : 'M2-49 14-51 32-39 12-36Z',
      transform: rock.firstElementChild!.getAttribute('transform')!, fill: '#655339', 'fill-opacity': .24, opacity: 0,
    }, rock);
    return { x, y, rock, shade, ink: 0, lastInk: 0, shift: 0, lastShift: 0 };
  }).sort((a, b) => a.y - b.y);
  const actors = Array.from(svg.querySelectorAll<SVGGElement>('[data-actor]'), (el, i) => {
    const shape = findElement<SVGGElement>(el, '.hamster-shape');
    const shadow = create('use', { class: 'ham-shadow', href: '#' + ids.get('hp429-worker-shade'),
      transform: i === 1 ? 'scale(-1 1)' : 'scale(1)' }, el);
    el.insertBefore(shadow, shape);
    const feet = [-32, 29].map(x => {
      const contact = create('ellipse', { class: 'foot-contact', cx: x, cy: 7, rx: 18, ry: 2.2, fill: '#65533a', opacity: .26 }, el);
      el.insertBefore(contact, shape);
      return contact;
    });
    return {
      el, feet,
      bob: findElement<SVGGElement>(el, '.ham-bob'),
      head: findElement<SVGGElement>(el, '.ham-head'),
      front: findElement<SVGGElement>(el, '.ham-foot-front'),
      back: findElement<SVGGElement>(el, '.ham-foot-back'),
      paw: findElement<SVGElement>(el, '.ham-paw'),
      cargo: findElement<SVGGElement>(el, '.ham-cargo'),
      eyes: Array.from(el.querySelectorAll<SVGElement>('.ham-eye')),
    };
  });
  const pushers = actors.slice(0, 2).map(actor => {
    part('push-workers').appendChild(actor.el)
    actor.cargo.setAttribute('display', 'none')
    actor.paw.setAttribute('display', 'none')
    for (const child of actor.bob.children) {
      if (child.tagName.toLowerCase() === 'path' && child.getAttribute('d')?.startsWith('M26-65')) {
        child.setAttribute('display', 'none')
      }
    }
    // Palms stay fixed against the carton while the shoulders tremble.
    const arms = [0, 1].map(index => {
      const group = create('g', {}, actor.bob)
      actor.bob.insertBefore(group, actor.head)
      const arm = create('path', { fill: index ? 'var(--ham-fur,#c89a60)' : 'var(--ham-shade,#aa784c)' }, group)
      const hand = create('g', {}, group)
      create('path', { d: 'M-6-7Q1-12 8-6L13-3Q16 1 12 5L4 8Q-3 8-7 3Z', fill: '#e7c18e' }, hand)
      create('path', { d: 'M5-4 8 1M1-2 4 3', stroke: '#ad805b', 'stroke-width': 1, 'stroke-linecap': 'round', fill: 'none' }, hand)
      return { arm, hand }
    })
    create('path', { d: 'M4-97 15-94M35-94 44-97', stroke: '#886748', 'stroke-width': 2, 'stroke-linecap': 'round', fill: 'none' }, actor.head)
    const mouth = create('ellipse', { cx: 43, cy: -61, rx: 3.1, ry: 2.4, fill: '#8b6550' }, actor.head)
    return { ...actor, arms, mouth }
  })
  const porters = actors.slice(2).map(actor => ({
    ...actor,
    visible: false,
    topBox: create('use', { href: parcelRef, transform: 'translate(49 -78) scale(.82)' }, actor.cargo),
  }))
  function stepFeet(actor: typeof actors[number], frontX: number, frontLift: number, backX: number, backLift: number) {
    set(actor.front, `translate(${frontX.toFixed(2)} ${(-frontLift).toFixed(2)})`);
    set(actor.back, `translate(${backX.toFixed(2)} ${(-backLift).toFixed(2)})`);
    actor.feet[0].setAttribute('cx', (backX - 32).toFixed(2));
    actor.feet[1].setAttribute('cx', (frontX + 29).toFixed(2));
    actor.feet[0].setAttribute('opacity', (.26 - backLift * .04).toFixed(2));
    actor.feet[1].setAttribute('opacity', (.26 - frontLift * .04).toFixed(2));
  }
  const slopes = [surfaces.filter(edge => edge.x < 700), surfaces.filter(edge => edge.x >= 700)];
  const dropInterval = .72, dropCount = 12, dropCycle = dropCount * dropInterval;
  const { x: viewLeft, width: viewWidth } = svg.viewBox.baseVal;
  const viewRight = viewLeft + viewWidth, closeZoom = 3.2;
  const closeTx = viewLeft + viewWidth / 2 - 1100 * closeZoom, closeTy = 420 - 566 * closeZoom;
  // Clear both camera framings, including the rotating carton and its painted shadow.
  const exitMargin = 65;
  const exitLeft = Math.min(viewLeft, (viewLeft - closeTx) / closeZoom) - exitMargin;
  const exitRight = Math.max(viewRight, (viewRight - closeTx) / closeZoom) + exitMargin;
  const outline = [[-29,-24], [14,-30], [32,-18], [32,23], [-12,30], [-29,16]];
  const deliverySlots = [0, 1, 3, 4, 5, 6, 8, 9, 10, 11];
  const drops = deliverySlots.map(i => {
    const el = create('g', {}, sky);
    create('use', {href:parcelRef, transform:'translate(0 21)'}, el);
    const dust = create('g', {transform:'scale(0)'}, impactDust);
    create('path',{d:'M-16 0Q-22-12-13-15-7-20 0-11 4-22 13-18 23-15 19-6 29-9 31-1 28 4H-20Z'},dust);
    const slope = slopes[i % 2], side = i % 2 === 0 ? -1 : 1;
    const downhill = slope.slice(Math.floor(i / 2) % slope.length);
    const target = downhill[0];
    const size = .67 + i % 3 * .09;
    const ground = shadowStamp(create('use', { href: '#' + ids.get('hp429-drop-shade') }, groundShadows));
    const vx = side * (14 + i % 4 * 6);
    const spin = side * (12 + i % 3 * 7), hitAngle = (i % 3 - 1) * 8;
    const angle = hitAngle * Math.PI / 180;
    // Aim the uphill corner at the exposed edge of a carton in the illustration.
    const [cx, cy] = side < 0 ? outline[3] : outline[5];
    const hitX = target.x - size * (cx * Math.cos(angle) - cy * Math.sin(angle));
    const hitY = target.y - size * (cx * Math.sin(angle) + cy * Math.cos(angle));
    const fallTime = Math.sqrt(2 * (hitY + 150) / parcelGravity);
    const profile = [...downhill, { x: side < 0 ? 305 : 1040, y: 598 }];
    const terrain = profile.slice(1).map((to, j) => ({ from: profile[j], to }));
    const motion = traceParcel({
      corners: outline.map(([x,y]) => [x * size, y * size]),
      start: { x: hitX - vx * fallTime, y: -150, angle: hitAngle - spin * fallTime },
      velocity: { x: vx, y: 0 }, spin,
      surfaces: terrain, friction: .32, floor: 598, floorFriction: .12,
      duration: dropCycle, collected: ({ x }) => x < exitLeft || x > exitRight,
    });
    return {el, dust, target, downhill, size, motion, slot: i, ground};
  });
  const beads = Array.from({length:5}, () => create('path', {
    d:'M0-5C-2-1-5 3-4 6Q-3 10 1 9Q6 8 4 4Z',transform:'scale(0)'
  }, sweat));
  const skid = Array.from({length:4}, () => create('ellipse', {cx:0,cy:0,rx:0,ry:0},skidDust));
  // Every stride makes forward progress. Speed rises after the close-up;
  // integrating the ramp keeps both position and velocity continuous.
  function pushDistance(time: number) {
    const ramp = clamp((time - 4.2) / 1.8);
    return 12 * time + 32 * 1.8 * (ramp ** 3 - .5 * ramp ** 4)
      + 32 * Math.max(0,time - 6) + .35 * (1 - Math.cos(time * 17));
  }
  function outboundX(distance: number, start: number, hiddenStart: number, exit: number, facing: number) {
    const firstTrip = Math.abs(exit - start);
    if (distance < firstTrip) return start + facing * distance;
    // Both the box AND its worker have left the crop before this reset.
    // The next trip starts behind the body of the pile.
    return hiddenStart + facing * mod(distance - firstTrip,Math.abs(exit - hiddenStart));
  }
  function pushPose(a: typeof pushers[number], time: number, x: number, y: number, scale: number, facing: number, phaseOffset: number) {
    const p = mod(time + phaseOffset, 2.8);
    const effort = .25 + .75 * Math.sin(Math.PI * clamp((p - .18) / 2.1));
    const actorX = x, lean = 9 + effort * 5;
    const bob = Math.sin(time * 38 + phaseOffset) * effort * .72;
    set(a.el,'translate(' + actorX.toFixed(3) + ' ' + y + ') scale(' + (scale * facing) + ' ' + scale + ')');
    set(a.bob,'translate(0 ' + bob.toFixed(3) + ') rotate(' + lean.toFixed(3) + ' -22 -8)');
    set(a.head,'rotate(' + (-3 - effort * 2 + Math.sin(time * 28) * .6 * effort).toFixed(3) + ' 16 -77)');
    const foot = Math.sin(time * 17 + phaseOffset) * (3 + effort * 6);
    stepFeet(a, foot, Math.max(0,Math.cos(time * 17)) * 1.7, -foot * .9, 0);
    const angle = -lean * Math.PI / 180, c = Math.cos(angle), s = Math.sin(angle);
    a.arms.forEach((arm,j) => {
      const targetX = j ? 80 : 83, targetY = j ? -45 : -66;
      const dx = targetX + 22, dy = targetY - bob + 8;
      const hx = dx * c - dy * s - 22, hy = dx * s + dy * c - 8;
      const sx = j ? 7 : 25, sy = j ? -27 : -45;
      arm.arm.setAttribute('d','M'+(sx-6)+' '+(sy-6)+'Q'+(sx+5)+' '+(hy+14)+' '+(hx-3)+' '+(hy-5)+'L'+(hx+3)+' '+(hy+6)+'Q'+(sx+12)+' '+(hy+27)+' '+(sx-3)+' '+(sy+8)+'Z');
      set(arm.hand,'translate('+hx.toFixed(3)+' '+hy.toFixed(3)+') rotate('+(-lean).toFixed(3)+')');
    });
    const eyeHeight = .8 - effort * .42;
    for (const eye of a.eyes) set(eye,'translate(0 -88) scale(1 '+eyeHeight.toFixed(3)+') translate(0 88)');
    a.mouth.setAttribute('ry',(1.7 + effort * 1.3).toFixed(2));
    return {effort,x:actorX};
  }
  let previousReveal = -1;
  function render(t: number) {
    // Work moves forward during the close-up; the camera reveals the whole hill once.
    const reveal = ease((t - 4.2) / 5.0), zoom = lerp(closeZoom,1,reveal);
    const tx = lerp(closeTx,0,reveal), ty = lerp(closeTy,0,reveal);
    if (reveal !== previousReveal) {
      set(camera,'translate('+tx.toFixed(3)+' '+ty.toFixed(3)+') scale('+zoom.toFixed(5)+')');
      previousReveal = reveal;
    }
    const distance = pushDistance(t);
    const hero = pushPose(pushers[0],t,outboundX(distance,1060,675,1280,1),608,.62,1,0);
    const left = pushPose(pushers[1],t,outboundX(distance,279,665,-100,-1),608,.57,-1,1.2);
    set(heroBox,'translate('+(hero.x+86).toFixed(3)+' 601) scale(1.32)');
    set(leftBox,'translate('+(left.x-79).toFixed(3)+' 603) scale(1.1)');
    // Porters enter and leave beyond the crop; recycled instances never jump in view.
    const lastPorter = Math.floor((t + 1.8) / 5.5);
    for (const [i, a] of porters.entries()) {
      const n = lastPorter - mod(lastPorter - i, porters.length);
      const age = t - (n * 5.5 - 1.8), x = -150 + age * 104;
      if (n < 0 || x > 1320) {
        if (a.visible) set(a.el, 'translate(-400 660)');
        a.visible = false;
        continue;
      }
      a.visible = true;
      const gait = t * 17 + n * 1.7;
      set(a.el,'translate('+x.toFixed(3)+' 658) scale(.5)');
      set(a.bob,'translate(0 '+(-Math.abs(Math.sin(gait))*3).toFixed(3)+') rotate(4 0 -25)');
      set(a.head,'rotate('+(-4+Math.sin(gait*.5)*1.5).toFixed(3)+' 16 -77)');
      stepFeet(a, Math.sin(gait)*11, Math.max(0,Math.cos(gait))*4, -Math.sin(gait)*10, Math.max(0,-Math.cos(gait))*4);
      set(a.cargo,'rotate('+(Math.sin(gait*.5)*2).toFixed(3)+' 50 -45)');
      set(a.topBox,'translate(49 -78) rotate('+(Math.sin(gait*.5+1)*2.5).toFixed(3)+') scale(.82)');
    }
    for (const surface of surfaces) { surface.shift = 0; surface.ink = 0; }
    drops.forEach(({ el, dust, target, downhill, size, motion, slot, ground }) => {
      const age = mod(t - slot * dropInterval, dropCycle);
      const pose = motion.at(age);
      set(el, `translate(${pose.x.toFixed(3)} ${pose.y.toFixed(3)}) rotate(${pose.angle.toFixed(3)}) scale(${size})`);
      const bottom = pose.y + 30 * size, lift = Math.max(0, 598 - bottom);
      ground(pose.x + lift * .3, 598, size, 1 - lift / 110);
      for (const ledge of downhill) {
        const gap = ledge.y - bottom;
        const proximity = clamp(1 - Math.abs(pose.x - ledge.x) / 54);
        const ink = proximity * clamp(1 - Math.max(0, gap) / 86) * clamp(1 + (gap + 6) / 22);
        ledge.ink = Math.max(ledge.ink, Math.round(ink * 32));
      }
      const hit = motion.impact;
      const landed = hit ? age - hit.time : -1;
      if (hit && landed >= 0 && landed < .48) {
        const jolt = Math.sin(landed * 29) * Math.exp(-landed * 8);
        target.shift = jolt * 2.5;
        const puff = Math.sin(landed / .48 * Math.PI) * .45;
        set(dust, `translate(${hit.x} ${hit.y - landed * 13}) scale(${puff})`);
      } else set(dust, 'scale(0)');
    });
    for (const surface of surfaces) {
      if (surface.shift !== surface.lastShift) {
        set(surface.rock, `translate(0 ${surface.shift.toFixed(3)})`);
        surface.lastShift = surface.shift;
      }
      if (surface.ink !== surface.lastInk) {
        surface.shade.setAttribute('opacity', String(surface.ink / 32));
        surface.lastInk = surface.ink;
      }
    }
    beads.forEach((bead,i) => {
      const progress = mod(t * .86 + i * .27,1), growing = Math.sin(progress*Math.PI), isLeft = i > 2;
      const x = isLeft ? left.x-11-progress*10 : hero.x+19-progress*10-i*3;
      const y = (isLeft?550:546) + progress*37;
      set(bead,'translate('+x.toFixed(3)+' '+y.toFixed(3)+') rotate('+(isLeft?22:-20)+') scale('+(growing*(isLeft?.32:.38)).toFixed(3)+')');
    });
    skid.forEach((puff,i) => {
      const q = mod(t*1.35+i*.23,1), size = Math.sin(q*Math.PI), isLeft = i>1;
      puff.setAttribute('cx',((isLeft?left.x+22:hero.x-21)+(isLeft?1:-1)*q*13).toFixed(2));
      puff.setAttribute('cy',(612-q*3).toFixed(2));
      puff.setAttribute('rx',(size*4.2).toFixed(2)); puff.setAttribute('ry',(size*2.0).toFixed(2));
    });
    scene.dataset.phase = t < 4.2 ? 'close-up' : t < 9.2 ? 'reveal' : 'wide';
    scene.dataset.time = t.toFixed(2);
  }
  const stillFrame = 12
  let elapsed = reducedMotion ? stillFrame : 0
  let paused = false
  let offscreen = false
  let frameId = 0
  let lastFrame: number | undefined

  function canPlay() {
    return !reducedMotion && !paused && !document.hidden && !offscreen
  }

  function frame(now: number) {
    frameId = 0
    if (!canPlay()) return
    if (lastFrame !== undefined) elapsed += Math.min((now - lastFrame) / 1000, .06)
    lastFrame = now
    render(elapsed)
    frameId = requestAnimationFrame(frame)
  }

  function sync() {
    cancelAnimationFrame(frameId)
    lastFrame = undefined
    frameId = canPlay() ? requestAnimationFrame(frame) : 0
  }

  function replay() {
    elapsed = 0
    render(elapsed)
    sync()
  }

  document.addEventListener('visibilitychange', sync)
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(entries => {
        const nextOffscreen = !entries[entries.length - 1].isIntersecting
        if (offscreen !== nextOffscreen) {
          offscreen = nextOffscreen
          sync()
        }
      })
    : undefined
  observer?.observe(scene)
  render(elapsed)
  sync()

  return {
    replay,
    setPaused(value: boolean) { paused = value; sync() },
    setReducedMotion(reduced: boolean) {
      reducedMotion = reduced
      if (reduced) elapsed = stillFrame
      render(elapsed)
      sync()
    },
    destroy() {
      cancelAnimationFrame(frameId)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
    },
  };
}
</script>

<style scoped>
.hp429-scene {
  --hp-sky-top: #f4ead8; --hp-sky: #e8e3c9; --hp-sun: #fdf6d5;
  --hp-paper-shadow: #d4cbbb; --hp-mountain-far: #dadcc1; --hp-mountain-fold: #e5e2ca; --hp-mountain-near: #bcc7ac;
  --hp-pine: #869981; --hp-ground-back: #aebc91; --hp-ground: #c5c69d;
  --hp-path: #d3c99e; --hp-path-light: #eee0b9; --hp-path-edge: #b5ac85; --hp-grass: #89966c;
  --hp-leaf-dark: #83936f; --hp-leaf-mid: #a5b17c; --hp-leaf-light: #c2c58e; --hp-leaf-fold: #97a26f;
  --hp-wall: #dfcda8; --hp-wall-shade: #b4a487; --hp-wall-side: #c2b28f;
  --hp-foreground: #82916f;
  position: relative; margin: 0; min-width: 0; width: 100%;
}
.hp429-window { padding: 5px; overflow: hidden; }
.hp429-art { display: block; width: 100%; height: auto; overflow: visible; isolation: isolate; }
.hp429-art [data-part], .hp429-art [data-actor], .hp429-art .ham-bob, .hp429-art .ham-head, .hp429-art .ham-eye, .hp429-art .ham-cargo, .hp429-art .ham-foot-back, .hp429-art .ham-foot-front { transform-box: view-box; }
@media (max-width: 420px) {
  .hp429-window { margin-inline: -9px; padding: 4px; }
}
.hp429-scene[data-theme="dark"] {
  --hp-sky-top: #253536; --hp-sky: #354a47; --hp-sun: #ddcd9d; --hp-paper-shadow: #15231f;
  --hp-mountain-far: #3a5149; --hp-mountain-fold: #3f5850; --hp-mountain-near: #466357; --hp-pine: #78917b;
  --hp-ground-back: #60795c; --hp-ground: #788462; --hp-path: #9c9d72; --hp-path-light: #c0b58a; --hp-path-edge: #727a57; --hp-grass: #526c4b;
  --hp-leaf-dark: #496549; --hp-leaf-mid: #738958; --hp-leaf-light: #94a66b; --hp-leaf-fold: #59764d;
  --hp-wall: #b3ab89; --hp-wall-shade: #817f64; --hp-wall-side: #999474; --hp-foreground: #334e42;
}
</style>

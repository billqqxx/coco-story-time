import { WORD_ART } from "./art.js";

/**
 * Original layered SVG scenes for Coco's Animated Picture Books.
 * Every page has its own composition; CSS animations live in story.css.
 * No external images, no generated stock art.
 */

function artInner(id) {
  return String(WORD_ART[id] || "").replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
}

function prop(id, x, y, size, cls = "", style = "") {
  const body = artInner(id);
  if (!body) return "";
  return `<g transform="translate(${x} ${y}) scale(${size / 100})"><g class="${cls}"${style ? ` style="${style}"` : ""}>${body}</g></g>`;
}

function frame(label, inner) {
  return `<div class="picture-stage" data-picture="${label}"><svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" class="picture-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg></div>`;
}

const SKY_DEFS = `
  <linearGradient id="pDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#A9E2FF"/><stop offset="68%" stop-color="#E6F7FF"/><stop offset="100%" stop-color="#FFF4D4"/></linearGradient>
  <linearGradient id="pPond" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6DCFF0"/><stop offset="100%" stop-color="#2789C4"/></linearGradient>
  <linearGradient id="pNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#111A4A"/><stop offset="52%" stop-color="#253484"/><stop offset="100%" stop-color="#624A9D"/></linearGradient>
  <linearGradient id="pDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7387D9"/><stop offset="56%" stop-color="#F4A6A7"/><stop offset="100%" stop-color="#FFE1A8"/></linearGradient>
  <linearGradient id="pSnowSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BBD9FA"/><stop offset="58%" stop-color="#E4F1FF"/><stop offset="100%" stop-color="#FFF3F0"/></linearGradient>
  <linearGradient id="pSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#946447"/><stop offset="100%" stop-color="#563A2E"/></linearGradient>
  <radialGradient id="pGlow"><stop offset="0%" stop-color="#FFF9C7" stop-opacity=".95"/><stop offset="100%" stop-color="#FFF9C7" stop-opacity="0"/></radialGradient>
`;

function cloud(x, y, scale = 1, cls = "", opacity = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}"><g class="${cls}"><ellipse cx="0" cy="8" rx="66" ry="25" fill="#FFFFFF"/><circle cx="-33" cy="-10" r="27" fill="#FFFFFF"/><circle cx="2" cy="-25" r="37" fill="#FFFFFF"/><circle cx="38" cy="-8" r="25" fill="#FFFFFF"/></g></g>`;
}

function twinkleField(points, color = "#FFF6C8") {
  return points.map(([x, y, s, delay = 0], index) => `<path d="M0 -6 L1.8 -1.8 6 0 1.8 1.8 0 6 -1.8 1.8 -6 0 -1.8 -1.8Z" fill="${color}" transform="translate(${x} ${y}) scale(${s})" class="p-twinkle" style="animation-delay:${-delay || -index * 0.37}s"/>`).join("");
}

function starCharacter(x, y, scale = 1, mood = "happy", cls = "", style = "") {
  const eyes = mood === "sleep"
    ? `<path d="M-11 -2 Q-7 2 -3 -2 M3 -2 Q7 2 11 -2" fill="none" stroke="#5B3B21" stroke-width="2.3" stroke-linecap="round"/>`
    : `<circle cx="-7" cy="-2" r="2.5" fill="#5B3B21"/><circle cx="7" cy="-2" r="2.5" fill="#5B3B21"/><circle cx="-6" cy="-3" r=".8" fill="#FFFFFF"/><circle cx="8" cy="-3" r=".8" fill="#FFFFFF"/>`;
  const mouth = mood === "sad"
    ? `<path d="M-4 8 Q0 4 4 8" fill="none" stroke="#5B3B21" stroke-width="2" stroke-linecap="round"/>`
    : `<path d="M-4 7 Q0 12 4 7" fill="none" stroke="#5B3B21" stroke-width="2" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}"${style ? ` style="${style}"` : ""}>
    <path d="M0 -31 L9 -10 31 -8 14 7 20 29 0 17 -20 29 -14 7 -31 -8 -9 -10Z" fill="#FFD45B" stroke="#E6A32A" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="-13" cy="8" rx="5" ry="3" fill="#F58E87" opacity=".55"/><ellipse cx="13" cy="8" rx="5" ry="3" fill="#F58E87" opacity=".55"/>
    ${eyes}${mouth}
  </g></g>`;
}

function moonCharacter(x, y, r = 42, cls = "", sleeping = false) {
  const eyes = sleeping
    ? `<path d="M-15 -2 Q-9 4 -3 -2 M8 -2 Q14 4 20 -2" fill="none" stroke="#8B7756" stroke-width="3" stroke-linecap="round"/>`
    : `<circle cx="-11" cy="-2" r="3" fill="#7C684A"/><circle cx="15" cy="-2" r="3" fill="#7C684A"/>`;
  return `<g transform="translate(${x} ${y}) scale(${r / 42})"><g class="${cls}">
    <circle r="46" fill="url(#pGlow)"/><circle r="38" fill="#FFF4BC" stroke="#F1D98B" stroke-width="2"/>
    <circle cx="-19" cy="-7" r="6" fill="#EFD991" opacity=".7"/><circle cx="18" cy="14" r="4" fill="#EFD991" opacity=".65"/><circle cx="12" cy="-21" r="3" fill="#EFD991" opacity=".55"/>
    ${eyes}<path d="M-7 15 Q3 23 13 15" fill="none" stroke="#8B7756" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="-25" cy="11" rx="5" ry="3" fill="#F5A68E" opacity=".48"/><ellipse cx="29" cy="11" rx="5" ry="3" fill="#F5A68E" opacity=".48"/>
  </g></g>`;
}

function nightScene(inner, { moon = true, meadow = true, sleeping = false, stars = true } = {}) {
  const starPoints = [[52, 68, .9, 0], [135, 42, .6, .4], [213, 91, .75, .9], [331, 54, .55, 1.4], [461, 132, .9, .7], [82, 164, .55, 1.8], [410, 205, .65, 1.2], [173, 146, .45, 2.1], [321, 167, .5, .2]];
  return `<defs>${SKY_DEFS}</defs>
    <rect width="520" height="400" fill="url(#pNight)"/>
    ${stars ? twinkleField(starPoints) : ""}
    ${moon ? moonCharacter(423, 77, 36, "p-moon-halo", sleeping) : ""}
    ${meadow ? `<path d="M0 328 Q110 270 240 319 T520 304 L520 400 L0 400Z" fill="#1D425F"/><path d="M0 353 Q140 314 290 351 T520 335 L520 400 L0 400Z" fill="#17354F"/><g fill="#478A77" opacity=".55"><path d="M35 347 q6-20 11 0 q8-16 11 0Z"/><path d="M435 341 q5-19 10 0 q7-14 11 0Z"/><path d="M385 364 q4-14 8 0Z"/></g>` : ""}
    ${inner}`;
}

function dayMeadow(inner, { pond = false, sunX = 445, sunY = 68, path = false, flowers = true, dusk = false } = {}) {
  return `<defs>${SKY_DEFS}</defs>
    <rect width="520" height="400" fill="url(${dusk ? "#pDusk" : "#pDay"})"/>
    <circle cx="${sunX}" cy="${sunY}" r="68" fill="url(#pGlow)"/><g class="p-sun" style="transform-origin:${sunX}px ${sunY}px"><circle cx="${sunX}" cy="${sunY}" r="34" fill="#FFD056"/></g>
    ${cloud(118, 83, .72, "p-cloud-drift", .86)}${cloud(313, 112, .5, "p-cloud-drift-slow", .62)}
    <path d="M0 263 Q110 198 250 253 T520 228 L520 400 L0 400Z" fill="#8CD69D"/>
    <path d="M0 313 Q160 250 318 303 T520 286 L520 400 L0 400Z" fill="#62C18A"/>
    ${path ? `<path d="M245 287 Q312 277 326 301 Q300 337 250 327 Q280 308 245 287Z" fill="#F8E1AC" opacity=".95"/>` : ""}
    ${pond ? `<ellipse cx="358" cy="343" rx="142" ry="38" fill="#8EDAF2"/><ellipse cx="358" cy="340" rx="130" ry="31" fill="url(#pPond)"/><g fill="#3B9E82"><ellipse cx="270" cy="347" rx="24" ry="7"/><ellipse cx="412" cy="355" rx="20" ry="6"/></g><circle cx="294" cy="344" r="6" fill="#F6B7CB"/>` : ""}
    ${flowers ? `<g fill="#FFF8D9"><circle cx="53" cy="349" r="5"/><circle cx="87" cy="362" r="4"/><circle cx="473" cy="346" r="5"/></g><g fill="#F69A9A"><circle cx="63" cy="360" r="4"/><circle cx="463" cy="362" r="4"/></g>` : ""}
    ${inner}`;
}

const RENDERERS = {};

/* 1 · Little Star's Way Home */
RENDERERS["little-star/falling"] = () => nightScene(`
  <path d="M395 53 Q348 134 287 207" fill="none" stroke="#FFF3B2" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 10" opacity=".75"/>
  <g class="p-star-drop"><circle cx="288" cy="230" r="46" fill="url(#pGlow)"/>${starCharacter(288, 230, .92, "happy")}</g>
  <path d="M0 344 Q92 302 196 341 Q286 369 364 338" fill="none" stroke="#92CBB1" stroke-width="8" opacity=".28"/>
  <g class="p-spark-orbit"><circle cx="288" cy="230" r="62" fill="none" stroke="#FFF2AD" stroke-width="2" stroke-dasharray="3 12" opacity=".6"/></g>`);

RENDERERS["little-star/wish"] = () => nightScene(`
  ${starCharacter(198, 278, .86, "sad", "p-star-sigh")}
  <g class="p-float-slow">
    <circle cx="310" cy="130" r="37" fill="#FFFFFF" opacity=".2"/><circle cx="352" cy="112" r="47" fill="#FFFFFF" opacity=".16"/><circle cx="391" cy="145" r="32" fill="#FFFFFF" opacity=".15"/>
    <g transform="translate(345 124) scale(.72)">${artInner("home")}</g>
    <text x="330" y="218" font-size="16" fill="#FFF4C5" font-weight="900" letter-spacing=".08em">home…</text>
  </g>
  <path d="M160 306 Q196 290 230 306" fill="none" stroke="#79B8AD" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  <text x="288" y="288" font-size="12" fill="#FFE49A" opacity=".8">✦</text>`);

RENDERERS["little-star/wind"] = () => nightScene(`
  <path class="p-wind-1" d="M42 157 C144 112 210 170 344 133 S430 122 478 139" fill="none" stroke="#C7E8FF" stroke-width="7" stroke-linecap="round"/>
  <path class="p-wind-2" d="M55 202 C150 168 222 224 392 185" fill="none" stroke="#D9F0FF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <g transform="translate(355 242) scale(.52)" opacity=".85"><g class="p-cloud-peek"><ellipse cx="0" cy="8" rx="66" ry="25" fill="#DDEBFF"/><circle cx="-33" cy="-10" r="27" fill="#DDEBFF"/><circle cx="2" cy="-25" r="37" fill="#DDEBFF"/><circle cx="38" cy="-8" r="25" fill="#DDEBFF"/></g></g>
  <g class="p-grass-shiver" fill="#4E9C83"><path d="M118 343 q4-24 10 0 q8-18 11 0Z"/><path d="M149 342 q5-18 9 0Z"/></g>
  ${starCharacter(234, 280, .98, "sad", "p-star-shiver")}
  <g fill="#D2EDFF" opacity=".8"><circle cx="183" cy="252" r="3"/><circle cx="303" cy="298" r="2.5"/><circle cx="296" cy="252" r="2"/></g>`);

RENDERERS["little-star/cloud"] = () => nightScene(`
  <g transform="translate(326 247) scale(1.24)"><g class="p-cloud-lift">
    <ellipse cx="0" cy="22" rx="111" ry="42" fill="#EAF4FF"/><circle cx="-58" cy="-4" r="44" fill="#FFFFFF"/><circle cx="6" cy="-34" r="58" fill="#FFFFFF"/><circle cx="66" cy="-4" r="43" fill="#F8FCFF"/><path d="M-102 28 Q0 65 102 28 Q0 49 -102 28Z" fill="#C2D9F5" opacity=".5"/>
  </g></g>
  <g class="p-star-on-cloud">${starCharacter(326, 204, .58, "happy")}</g>
  <path d="M418 288 L418 208 M408 225 L418 208 L428 225" fill="none" stroke="#FFE798" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
  <g class="p-float-slow"><text x="146" y="238" font-size="25" fill="#FFF0A8" font-weight="900">up!</text></g>
  <g fill="#FFECA1"><path d="M130 162 l2.6 6 6 2.6 -6 2.6 -2.6 6 -2.6-6 -6-2.6 6-2.6Z"/><path d="M434 112 l2 4.8 4.8 2 -4.8 2 -2 4.8 -2-4.8 -4.8-2 4.8-2Z"/></g>`);

RENDERERS["little-star/up-high"] = () => nightScene(`
  ${twinkleField([[95, 233, 1], [156, 167, .6], [424, 242, .8], [346, 288, .5], [193, 101, .7], [468, 150, .6], [63, 133, .55]], "#FFF3AE")}
  <g transform="translate(262 232) scale(1.13)"><g class="p-cloud-drift"><ellipse cx="0" cy="15" rx="100" ry="35" fill="#F6FCFF"/><circle cx="-52" cy="-3" r="38" fill="#FFFFFF"/><circle cx="1" cy="-29" r="49" fill="#FFFFFF"/><circle cx="56" cy="-3" r="36" fill="#FFFFFF"/></g></g>
  <g class="p-star-rise">${starCharacter(262, 178, .65, "happy")}</g>
  <g class="p-float-slow"><text x="122" y="113" font-size="19" fill="#FFF2AE" font-weight="900" letter-spacing=".05em">twinkle, twinkle</text></g>
  ${moonCharacter(432, 79, 30, "p-moon-halo")}`, { meadow: false });

RENDERERS["little-star/moon-hug"] = () => nightScene(`
  <circle cx="264" cy="184" r="128" fill="url(#pGlow)" opacity=".75"/>
  ${moonCharacter(238, 184, 84, "p-moon-halo")}
  <path d="M327 141 Q360 173 345 214" fill="none" stroke="#FFF1AE" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <g class="p-star-glow">${starCharacter(369, 195, .72, "happy")}</g>
  <g fill="#FFF1AE"><path d="M117 108 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3Z"/><path d="M424 104 l2.2 5.2 5.2 2.2 -5.2 2.2 -2.2 5.2 -2.2-5.2 -5.2-2.2 5.2-2.2Z"/></g>
  <path d="M69 327 Q120 292 178 317 Q240 346 286 316" fill="none" stroke="#62B7A0" stroke-width="7" stroke-linecap="round" opacity=".5"/>
  <g fill="#FFFFFF" opacity=".7"><circle cx="349" cy="122" r="2.3"/><circle cx="185" cy="294" r="2"/><circle cx="310" cy="95" r="3"/></g>
  <g class="p-heart-float"><path d="M126 239 C111 226 103 215 111 205 C118 196 127 200 126 209 C125 200 134 196 141 205 C149 215 141 226 126 239Z" fill="#FF8D9C"/></g>`);

RENDERERS["little-star/goodnight"] = () => nightScene(`
  ${moonCharacter(102, 78, 36, "p-moon-halo", true)}
  <g class="p-sleep-star">${starCharacter(407, 109, .62, "sleep")}<g class="p-zzz"><text x="20" y="-13" font-size="20" fill="#FFF1B3" font-weight="900">Z</text><text x="39" y="-32" font-size="14" fill="#FFF1B3" font-weight="900">z</text><text x="54" y="-45" font-size="10" fill="#FFF1B3" font-weight="900">z</text></g></g>
  <path d="M293 344 Q349 316 413 336 Q464 351 512 329" fill="none" stroke="#8CC8A9" stroke-width="5" stroke-linecap="round" opacity=".4"/>
  <g class="p-float-slow"><text x="153" y="269" font-size="16" fill="#FFEBA3" font-weight="800" letter-spacing=".06em">goodnight…</text></g>
  <g fill="#F9D582" opacity=".7"><circle cx="188" cy="316" r="3"/><circle cx="207" cy="329" r="2"/><circle cx="460" cy="305" r="2.5"/></g>`);

/* 2 · Pip Finds His Quack */
RENDERERS["duck-quack/pond"] = () => dayMeadow(`
  <g transform="translate(40 120) scale(.84)">${artInner("duck")}</g>
  <ellipse cx="122" cy="234" rx="33" ry="8" fill="#258AC1" opacity=".3"/>
  <g class="p-bubble"><rect x="293" y="98" width="155" height="74" rx="27" fill="#FFFFFF" opacity=".95"/><path d="M337 166 l-9 27 35-24Z" fill="#FFFFFF"/><text x="312" y="129" font-size="15" font-weight="900" fill="#367481">squeak…</text><text x="321" y="151" font-size="12" font-weight="700" fill="#6B97A1">tiny voice</text></g>
  <g stroke="#8DD5F2" stroke-width="3" fill="none" opacity=".8"><ellipse cx="133" cy="268" rx="32" ry="7"/><ellipse cx="137" cy="268" rx="52" ry="11" opacity=".5"/></g>`,
{ pond: true, flowers: true });

RENDERERS["duck-quack/try"] = () => dayMeadow(`
  <circle cx="250" cy="207" r="142" fill="#FFF5C5" opacity=".38"/>
  <g transform="translate(177 99) scale(1.42)">${artInner("duck")}</g>
  <g class="p-bubble p-bubble-wobble"><rect x="307" y="105" width="148" height="66" rx="25" fill="#FFFFFF"/><path d="M351 165 l-8 24 31-22Z" fill="#FFFFFF"/><text x="330" y="146" font-size="22" font-weight="900" fill="#2B7382">squeak!</text></g>
  <g stroke="#F8A84C" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".75"><path class="p-breath" d="M227 147 q12 10 24 0"/><path class="p-breath" style="animation-delay:.2s" d="M254 137 q9 7 18 0"/></g>
  <g fill="#96D9F0"><circle cx="108" cy="162" r="5" opacity=".6"/><circle cx="426" cy="227" r="4" opacity=".5"/></g>`,
{ pond: true, flowers: false });

RENDERERS["duck-quack/cheer"] = () => dayMeadow(`
  ${prop("bird", 47, 92, 90, "p-friend-hop")}
  <g transform="translate(403 219) scale(.9)"><g class="p-frog-hop">
    <ellipse cx="0" cy="8" rx="38" ry="29" fill="#5DCE7C"/><circle cx="-23" cy="-23" r="14" fill="#5DCE7C"/><circle cx="23" cy="-23" r="14" fill="#5DCE7C"/><circle cx="-23" cy="-25" r="9" fill="#FFF"/><circle cx="23" cy="-25" r="9" fill="#FFF"/><circle cx="-21" cy="-24" r="4" fill="#173D31"/><circle cx="25" cy="-24" r="4" fill="#173D31"/><path d="M-18 5 Q0 22 18 5" fill="none" stroke="#1D7654" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="20" rx="20" ry="11" fill="#B8F0B4" opacity=".75"/>
  </g></g>
  <g transform="translate(195 150) scale(.93)">${artInner("duck")}</g>
  <g class="p-float-slow"><rect x="142" y="51" width="192" height="53" rx="24" fill="#FFFFFF" opacity=".92"/><text x="165" y="86" font-size="21" font-weight="900" fill="#277775">You can do it!</text></g>
  <g fill="#FFD45B"><path class="p-sparkle" d="M117 218 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3Z"/><path class="p-sparkle" style="animation-delay:.4s" d="M360 112 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5-6 -6-2.5 6-2.5Z"/><path class="p-sparkle" style="animation-delay:.8s" d="M437 131 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2Z"/></g>`,
{ pond: true, flowers: true });

RENDERERS["duck-quack/friends"] = () => dayMeadow(`
  <g transform="translate(25 129) scale(.76)">${artInner("bird")}</g>
  <g transform="translate(174 91) scale(1.35)">${artInner("duck")}</g>
  <g class="p-quack-burst">
    <rect x="330" y="67" width="147" height="73" rx="30" fill="#FFFDF3" stroke="#F1D883" stroke-width="2"/><text x="347" y="119" font-size="33" font-weight="900" fill="#F28A37" letter-spacing=".03em">QUACK!</text>
  </g>
  <g fill="none" stroke="#F8C85D" stroke-width="4" stroke-linecap="round"><path class="p-sound-wave" d="M335 160 Q364 174 391 161"/><path class="p-sound-wave" style="animation-delay:.22s" d="M331 184 Q374 203 418 180"/><path class="p-sound-wave" style="animation-delay:.44s" d="M330 211 Q382 234 439 203"/></g>
  <g fill="#FFD45B"><path class="p-sparkle" d="M112 112 l3 8 8 3 -8 3 -3 8 -3-8 -8-3 8-3Z"/><path class="p-sparkle" style="animation-delay:.4s" d="M448 178 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5-6 -6-2.5 6-2.5Z"/></g>`,
{ pond: true, flowers: true });

RENDERERS["duck-quack/splash"] = () => dayMeadow(`
  <g transform="translate(181 105) scale(1.37)">${artInner("duck")}</g>
  <g fill="none" stroke="#D3F4FF" stroke-width="5" stroke-linecap="round">
    <path class="p-splash-drop" d="M130 266 Q86 242 74 201"/><path class="p-splash-drop" style="animation-delay:.25s" d="M407 265 Q455 243 468 197"/>
    <path class="p-splash-drop" style="animation-delay:.12s" d="M232 267 Q207 219 215 169"/><path class="p-splash-drop" style="animation-delay:.35s" d="M303 264 Q329 218 321 167"/>
  </g>
  <g fill="#DDF8FF"><circle class="p-water-bead" cx="81" cy="197" r="6"/><circle class="p-water-bead" style="animation-delay:.3s" cx="462" cy="187" r="7"/><circle class="p-water-bead" style="animation-delay:.15s" cx="213" cy="167" r="5"/><circle class="p-water-bead" style="animation-delay:.45s" cx="324" cy="163" r="5"/></g>
  <text x="161" y="333" font-size="22" font-weight="900" fill="#E3FAFF" letter-spacing=".1em" opacity=".9">SPLASH!</text>`,
{ pond: true, flowers: true });

RENDERERS["duck-quack/thank-you"] = () => dayMeadow(`
  ${prop("bird", 37, 101, 86, "p-friend-hop")}
  <g transform="translate(402 220) scale(.85)"><g class="p-frog-hop"><ellipse cx="0" cy="9" rx="37" ry="28" fill="#5DCE7C"/><circle cx="-23" cy="-23" r="14" fill="#5DCE7C"/><circle cx="23" cy="-23" r="14" fill="#5DCE7C"/><circle cx="-23" cy="-25" r="9" fill="#FFF"/><circle cx="23" cy="-25" r="9" fill="#FFF"/><circle cx="-21" cy="-24" r="4" fill="#173D31"/><circle cx="25" cy="-24" r="4" fill="#173D31"/><path d="M-18 6 Q0 23 18 6" fill="none" stroke="#1D7654" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="19" rx="19" ry="11" fill="#B8F0B4" opacity=".75"/></g></g>
  <g transform="translate(191 146) scale(.93)">${artInner("duck")}</g>
  <g class="p-heart-float"><path d="M165 108 C150 94 142 83 150 73 C157 64 166 68 165 77 C164 68 173 64 180 73 C188 83 180 94 165 108Z" fill="#FF8D9C"/></g>
  <g class="p-heart-float" style="animation-delay:.7s"><path d="M347 171 C337 161 331 153 337 146 C342 139 349 142 348 149 C347 142 354 139 359 146 C365 153 359 161 347 171Z" fill="#FF9D8D"/></g>
  <text x="177" y="322" font-size="17" fill="#1F6C58" font-weight="900">thank you, friends!</text>`,
{ pond: true, flowers: true });

RENDERERS["duck-quack/bye-bye"] = () => dayMeadow(`
  <circle cx="388" cy="286" r="51" fill="#FFE2A9" opacity=".7"/>
  ${prop("bird", 374, 84, 72, "p-friend-hop")}
  <g transform="translate(185 144) scale(.99)">${artInner("duck")}</g>
  <g class="p-wave-arm" transform="translate(128 215)"><path d="M0 0 Q-22 -20 -15 -42 Q-11 -51 -4 -44 L7 -21" fill="none" stroke="#F3C64C" stroke-width="8" stroke-linecap="round"/></g>
  <g class="p-float-slow"><rect x="295" y="115" width="164" height="64" rx="27" fill="#FFFDF4" opacity=".94"/><text x="322" y="137" font-size="17" font-weight="900" fill="#9A5B3C">Bye-bye,</text><text x="322" y="161" font-size="17" font-weight="900" fill="#9A5B3C">little friend!</text></g>
  <g fill="#F6B45B" opacity=".8"><path d="M91 182 q10 -8 21 -2"/><path class="p-friend-hop" d="M456 204 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3Z"/></g>`,
{ pond: true, flowers: true, dusk: true, sunX: 403, sunY: 205 });

/* 3 · The Sleepy Seed's Big Dream */
function gardenSky() {
  return `<defs>${SKY_DEFS}</defs><rect width="520" height="400" fill="url(#pDay)"/><circle cx="436" cy="69" r="73" fill="url(#pGlow)"/><g class="p-sun" style="transform-origin:436px 69px"><circle cx="436" cy="69" r="35" fill="#FFD056"/></g>
    <g class="p-cloud-drift" opacity=".76"><ellipse cx="115" cy="82" rx="63" ry="22" fill="#FFF"/><circle cx="86" cy="69" r="27" fill="#FFF"/><circle cx="121" cy="56" r="34" fill="#FFF"/><circle cx="152" cy="70" r="25" fill="#FFF"/></g>
    <path d="M0 178 Q127 154 249 176 T520 164 L520 220 L0 220Z" fill="#87D29C"/><path d="M0 196 Q143 176 255 194 T520 183 L520 230 L0 230Z" fill="#62BF8A"/>`;
}

function gardenSoil(wet = false) {
  return `<rect y="215" width="520" height="185" fill="url(#pSoil)"/>${wet ? `<ellipse cx="260" cy="288" rx="130" ry="79" fill="#3C2B28" opacity=".25"/>` : ""}
    <g fill="#B38661" opacity=".55"><circle cx="66" cy="270" r="3"/><circle cx="442" cy="255" r="4"/><circle cx="390" cy="332" r="3"/><circle cx="113" cy="357" r="2.5"/><circle cx="474" cy="369" r="2.8"/></g>
    <path d="M0 218 Q110 211 219 216 T520 214" fill="none" stroke="#4F9C73" stroke-width="7" stroke-linecap="round"/>`;
}

function seedCharacter(x, y, scale = 1, awake = false) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="0" rx="30" ry="21" fill="#F5D78A" stroke="#B48041" stroke-width="2.5" transform="rotate(-8)"/>
    <path d="M-20 -3 Q0 -11 20 -3" fill="none" stroke="#C79A57" stroke-width="2" opacity=".7"/>
    ${awake ? `<circle cx="-9" cy="-1" r="2.5" fill="#513725"/><circle cx="9" cy="-1" r="2.5" fill="#513725"/><path d="M-4 8 Q0 12 4 8" fill="none" stroke="#7D4A2D" stroke-width="2" stroke-linecap="round"/>` : `<path d="M-13 2 Q-8 6 -3 2 M3 2 Q8 6 13 2" fill="none" stroke="#68452D" stroke-width="2.2" stroke-linecap="round"/><text x="-14" y="-14" font-size="12" fill="#A57337" font-weight="900">z</text>`}
  </g>`;
}

function wateringCan(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="p-water-pour">
    <path d="M-28 -17 H13 L22 29 H-18Z" fill="#65B9D5"/><path d="M-26 -25 Q0 -42 19 -25" fill="none" stroke="#3A91B6" stroke-width="6" stroke-linecap="round"/><path d="M13 -4 L51 -28 L58 -18 L23 14Z" fill="#65B9D5"/><ellipse cx="56" cy="-23" rx="10" ry="6" transform="rotate(-33 56 -23)" fill="#4B9DC0"/><rect x="-25" y="-20" width="45" height="9" rx="4" fill="#4096BC"/>
  </g></g>`;
}

RENDERERS["sleepy-seed/plant"] = () => frame("sleepy-seed-plant", `${gardenSky()}${gardenSoil()}
  <g class="p-float-slow"><text x="150" y="160" font-size="17" font-weight="900" fill="#2D755A">Hello, little seed!</text></g>
  ${seedCharacter(260, 302, 1.05, false)}
  <g fill="none" stroke="#D4B17A" stroke-width="2" opacity=".7"><path d="M258 324 q-12 18 -25 22"/><path d="M264 325 q10 18 25 17"/><path d="M267 323 q2 22 11 31"/></g>
  <g fill="#F4CD72" opacity=".88"><circle cx="342" cy="284" r="3"/><circle cx="163" cy="293" r="2"/><circle cx="383" cy="330" r="3"/><circle cx="110" cy="316" r="2.5"/></g>
  <g class="p-sparkle" fill="#FFF4B2"><path d="M198 267 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2Z"/></g>`);

RENDERERS["sleepy-seed/water"] = () => frame("sleepy-seed-water", `${gardenSky()}${gardenSoil(true)}
  ${wateringCan(133, 129, .92)}
  <g fill="#8ED8F5">
    <path class="p-water-drop" d="M185 138 q-4 8 0 12 q5 -4 0 -12Z"/><path class="p-water-drop" style="animation-delay:.22s" d="M203 144 q-4 8 0 12 q5 -4 0 -12Z"/><path class="p-water-drop" style="animation-delay:.44s" d="M222 136 q-4 8 0 12 q5 -4 0 -12Z"/><path class="p-water-drop" style="animation-delay:.1s" d="M242 143 q-4 8 0 12 q5 -4 0 -12Z"/><path class="p-water-drop" style="animation-delay:.6s" d="M262 140 q-4 8 0 12 q5 -4 0 -12Z"/>
  </g>
  ${seedCharacter(269, 302, 1.05, true)}
  <g class="p-float-slow"><text x="306" y="268" font-size="15" font-weight="900" fill="#FBE3A0">drip, drop!</text></g>
  <ellipse cx="270" cy="332" rx="50" ry="13" fill="none" stroke="#A9D5D1" stroke-width="2" opacity=".45"/>`);

RENDERERS["sleepy-seed/sun"] = () => frame("sleepy-seed-sun", `${gardenSky()}${gardenSoil()}
  <g stroke="#F9BE45" stroke-width="5" stroke-linecap="round" opacity=".8" class="p-sun-rays" style="transform-origin:436px 69px"><line x1="436" y1="14" x2="436" y2="4"/><line x1="486" y1="37" x2="496" y2="30"/><line x1="491" y1="86" x2="503" y2="92"/><line x1="378" y1="70" x2="367" y2="69"/><line x1="392" y1="30" x2="384" y2="21"/></g>
  <g stroke="#FFE3A3" stroke-width="4" stroke-linecap="round"><path class="p-sun-ray-fall" d="M393 121 L367 171"/><path class="p-sun-ray-fall" style="animation-delay:.3s" d="M425 117 L407 173"/><path class="p-sun-ray-fall" style="animation-delay:.6s" d="M456 120 L440 160"/></g>
  ${seedCharacter(260, 305, 1.05, true)}
  <g class="p-sprout-early"><path d="M260 285 Q258 259 260 240" stroke="#67B971" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M260 249 Q245 238 234 248 Q247 255 260 249Z" fill="#76C77D"/></g>
  <g class="p-float-slow"><text x="100" y="155" font-size="16" fill="#9A673A" font-weight="900">Good morning, little seed!</text></g>`);

RENDERERS["sleepy-seed/up"] = () => frame("sleepy-seed-up", `${gardenSky()}${gardenSoil()}
  <g class="p-sprout-grow" style="transform-origin:260px 302px">
    <path d="M260 298 Q254 242 260 150" fill="none" stroke="#59B677" stroke-width="11" stroke-linecap="round"/>
    <path d="M259 231 Q211 207 184 239 Q226 260 259 231Z" fill="#77CC82"/><path d="M260 192 Q308 168 337 202 Q298 223 260 192Z" fill="#8CD98D"/>
    <path d="M185 238 Q221 221 258 231 M262 192 Q298 182 335 201" fill="none" stroke="#4B9C67" stroke-width="2.5" opacity=".55"/>
    <ellipse cx="260" cy="139" rx="18" ry="27" fill="#8CD98D"/><path d="M260 121 Q251 137 260 153 Q269 137 260 121Z" fill="#A9E6A2"/>
  </g>
  ${seedCharacter(260, 306, .65, false)}
  <g class="p-float-slow"><text x="308" y="165" font-size="22" fill="#257358" font-weight="900">up, up, up!</text></g>
  <g fill="#F9E8B0" class="p-sparkle"><path d="M168 159 l2.2 5.2 5.2 2.2 -5.2 2.2 -2.2 5.2 -2.2-5.2 -5.2-2.2 5.2-2.2Z"/></g>`);

RENDERERS["sleepy-seed/yellow"] = () => frame("sleepy-seed-yellow", `${gardenSky()}${gardenSoil()}
  <g class="p-flower-bloom" style="transform-origin:260px 186px">
    <g transform="translate(260 143)"><g class="p-petal-bloom">
      <g fill="#FFD457"><ellipse cx="0" cy="-46" rx="21" ry="35"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(45)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(90)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(135)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(180)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(225)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(270)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(315)"/></g>
      <circle r="29" fill="#E9A23F"/><circle r="22" fill="#FFD67A"/><circle cx="-9" cy="-2" r="3" fill="#8C572A"/><circle cx="9" cy="-2" r="3" fill="#8C572A"/><path d="M-7 10 Q0 18 7 10" fill="none" stroke="#8C572A" stroke-width="2.7" stroke-linecap="round"/>
    </g></g>
    <path d="M260 184 Q249 231 260 298" fill="none" stroke="#55B36A" stroke-width="12" stroke-linecap="round"/>
    <path d="M258 248 Q208 219 175 253 Q218 277 258 248Z" fill="#74C77C"/><path d="M262 258 Q310 233 340 261 Q305 286 262 258Z" fill="#8AD48C"/>
  </g>
  <g class="p-butterfly"><g transform="translate(114 155) rotate(-12)"><ellipse cx="-10" cy="-7" rx="13" ry="18" fill="#F69DB5"/><ellipse cx="10" cy="-7" rx="13" ry="18" fill="#F7B0C3"/><ellipse cx="-8" cy="10" rx="8" ry="10" fill="#FBC3D0"/><ellipse cx="8" cy="10" rx="8" ry="10" fill="#F69DB5"/><rect x="-1.5" y="-10" width="3" height="26" rx="1.5" fill="#694A64"/></g></g>
  <g class="p-float-slow"><text x="334" y="263" font-size="15" font-weight="900" fill="#783E18">yellow flower!</text></g>
  <circle cx="260" cy="143" r="90" fill="url(#pGlow)" opacity=".5"/>`);

RENDERERS["sleepy-seed/thank-you"] = () => frame("sleepy-seed-thank-you", `${gardenSky()}${gardenSoil()}
  <g class="p-petal-sway" style="transform-origin:260px 300px">
    <path d="M260 185 Q249 231 260 298" fill="none" stroke="#55B36A" stroke-width="12" stroke-linecap="round"/>
    <path d="M258 248 Q208 219 175 253 Q218 277 258 248Z" fill="#74C77C"/><path d="M262 258 Q310 233 340 261 Q305 286 262 258Z" fill="#8AD48C"/>
    <g transform="translate(260 143)">
      <g fill="#FFD457"><ellipse cx="0" cy="-46" rx="21" ry="35"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(45)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(90)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(135)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(180)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(225)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(270)"/><ellipse cx="0" cy="-46" rx="21" ry="35" transform="rotate(315)"/></g>
      <circle r="29" fill="#E9A23F"/><circle r="22" fill="#FFD67A"/><circle cx="-9" cy="-2" r="3" fill="#8C572A"/><circle cx="9" cy="-2" r="3" fill="#8C572A"/><path d="M-7 10 Q0 18 7 10" fill="none" stroke="#8C572A" stroke-width="2.7" stroke-linecap="round"/>
    </g>
  </g>
  <g class="p-butterfly" style="animation-delay:-1.3s"><g transform="translate(115 156) rotate(10)"><ellipse cx="-10" cy="-7" rx="13" ry="18" fill="#F69DB5"/><ellipse cx="10" cy="-7" rx="13" ry="18" fill="#F7B0C3"/><ellipse cx="-8" cy="10" rx="8" ry="10" fill="#FBC3D0"/><ellipse cx="8" cy="10" rx="8" ry="10" fill="#F69DB5"/><rect x="-1.5" y="-10" width="3" height="26" rx="1.5" fill="#694A64"/></g></g>
  <g class="p-heart-float"><path d="M390 215 C375 202 367 191 375 181 C382 172 391 176 390 185 C389 176 398 172 405 181 C413 191 405 202 390 215Z" fill="#F68D99"/></g>
  <g class="p-heart-float" style="animation-delay:.8s"><path d="M136 250 C126 241 121 234 126 228 C130 222 136 225 136 231 C136 225 142 222 146 228 C151 234 146 241 136 250Z" fill="#FFA4A4"/></g>`);

/* 4 · The Red Ball's Big Bounce */
RENDERERS["red-ball/play"] = () => dayMeadow(`
  <g stroke="#D6F2FF" stroke-width="5" stroke-linecap="round" fill="none"><path class="p-wind-1" d="M56 130 C145 100 197 151 299 120"/><path class="p-wind-2" d="M92 178 C177 154 219 194 326 166"/></g>
  <g class="p-ball-roll"><circle cx="366" cy="271" r="39" fill="#EE655D" stroke="#C84944" stroke-width="3"/><path d="M344 243 Q365 250 392 241" fill="none" stroke="#FFABA0" stroke-width="8" stroke-linecap="round"/><path d="M368 249 l7 13 14 2 -10 10 2 14 -13-7 -13 7 2-14 -10-10 14-2Z" fill="#FFF0C9"/></g>
  <g fill="none" stroke="#FFF1BE" stroke-width="3" stroke-linecap="round"><path class="p-spark-orbit" d="M434 260 q21 -12 30 0"/><path class="p-spark-orbit" d="M438 278 q15 8 23 0"/></g>
  <g class="p-float-slow"><text x="302" y="203" font-size="19" fill="#2C6C62" font-weight="900">wheee!</text></g>`);

RENDERERS["red-ball/bounce"] = () => dayMeadow(`
  <g fill="none" stroke="#FFF4C7" stroke-width="5" stroke-linecap="round" stroke-dasharray="5 12" opacity=".95"><path d="M57 280 Q126 156 202 262 Q268 153 341 247 Q398 164 457 231"/></g>
  <g class="p-ball-bounce"><circle cx="316" cy="205" r="36" fill="#EE655D" stroke="#C84944" stroke-width="3"/><path d="M296 180 Q315 187 340 178" fill="none" stroke="#FFABA0" stroke-width="7" stroke-linecap="round"/><path d="M316 185 l6.5 12 13 2 -9.5 9 2 13 -12-6.5 -12 6.5 2-13 -9.5-9 13-2Z" fill="#FFF0C9"/></g>
  <g transform="translate(84 289) scale(.4)"><g class="p-friend-hop"><ellipse cx="0" cy="8" rx="38" ry="29" fill="#B7D682"/><circle cx="0" cy="-22" r="25" fill="#C7E191"/><circle cx="-8" cy="-31" r="3" fill="#344C37"/><circle cx="8" cy="-31" r="3" fill="#344C37"/><path d="M-7 -18 Q0 -12 7 -18" fill="none" stroke="#415A3E" stroke-width="2.5" stroke-linecap="round"/><path d="M-28 8 q-28 0 -30 25" fill="none" stroke="#B7D682" stroke-width="12" stroke-linecap="round"/></g></g>
  <text x="390" y="314" font-size="19" font-weight="900" fill="#2B7C63">boing! boing!</text>`);

RENDERERS["red-ball/pond"] = () => dayMeadow(`
  ${prop("dog", 30, 201, 104, "p-dog-alert")}
  ${prop("duck", 396, 258, 92, "p-friend-hop")}
  <g class="p-ball-wobble"><circle cx="262" cy="196" r="39" fill="#EE655D" stroke="#C84944" stroke-width="3"/><path d="M241 168 Q262 176 289 166" fill="none" stroke="#FFABA0" stroke-width="8" stroke-linecap="round"/><path d="M262 176 l7 13 14 2 -10 10 2 14 -13-7 -13 7 2-14 -10-10 14-2Z" fill="#FFF0C9"/></g>
  <g stroke="#F6E8BE" stroke-width="3.5" fill="none" stroke-linecap="round"><path class="p-spark-orbit" d="M219 240 l-18 19"/><path class="p-spark-orbit" d="M230 249 l-9 23"/><path class="p-spark-orbit" d="M306 241 l18 19"/></g>
  <g class="p-float-slow"><rect x="173" y="72" width="213" height="56" rx="25" fill="#FFFDF3" opacity=".94"/><text x="194" y="108" font-size="23" font-weight="900" fill="#2C707A">Oh no! Help!</text></g>`,
{ pond: true, flowers: true });

RENDERERS["red-ball/catch"] = () => dayMeadow(`
  <g transform="translate(207 124) scale(1.18)"><g class="p-dog-leap">${artInner("dog")}</g></g>
  <g class="p-ball-catch"><circle cx="307" cy="139" r="34" fill="#EE655D" stroke="#C84944" stroke-width="3"/><path d="M288 114 Q307 121 329 113" fill="none" stroke="#FFABA0" stroke-width="7" stroke-linecap="round"/><path d="M307 120 l6 11.5 12 1.8 -9 8.8 2 12.4 -11-6.2 -11 6.2 2-12.4 -9-8.8 12-1.8Z" fill="#FFF0C9"/></g>
  ${prop("duck", 397, 270, 89, "p-friend-hop")}
  <g class="p-heart-float"><path d="M388 188 C376 178 370 169 376 161 C382 154 389 157 388 164 C387 157 394 154 400 161 C406 169 400 178 388 188Z" fill="#FF9FA7"/></g>
  <g fill="none" stroke="#FFF4C7" stroke-width="3.5" stroke-linecap="round"><path class="p-spark-orbit" d="M329 163 Q343 178 347 198"/><path d="M157 116 Q145 91 164 74" opacity=".8"/></g>
  <text x="169" y="342" font-size="17" font-weight="900" fill="#1F6A58">what a catch!</text>`,
{ pond: true, flowers: true });

RENDERERS["red-ball/home"] = () => dayMeadow(`
  ${prop("dog", 40, 218, 99, "p-dog-happy")}
  ${prop("duck", 411, 243, 85, "p-friend-hop")}
  <g class="p-ball-happy"><circle cx="263" cy="244" r="53" fill="#EE655D" stroke="#C84944" stroke-width="3.4"/><path d="M236 210 Q263 222 296 207" fill="none" stroke="#FFABA0" stroke-width="10" stroke-linecap="round"/><path d="M263 221 l9 18 20 3 -14 14 3 20 -18-10 -18 10 3-20 -14-14 20-3Z" fill="#FFF0C9"/></g>
  <g class="p-sparkle" fill="#FFD45B"><path d="M192 132 l3 8 8 3 -8 3 -3 8 -3-8 -8-3 8-3Z"/><path style="animation-delay:.4s" d="M333 160 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5-6 -6-2.5 6-2.5Z"/><path style="animation-delay:.8s" d="M401 185 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2Z"/></g>
  <text x="159" y="131" font-size="26" font-weight="900" fill="#2D7362">Hooray!</text>`);

RENDERERS["red-ball/again"] = () => dayMeadow(`
  ${prop("dog", 72, 225, 105, "p-dog-happy")}
  ${prop("duck", 382, 251, 88, "p-friend-hop")}
  <g class="p-ball-roll-slow"><circle cx="262" cy="258" r="47" fill="#EE655D" stroke="#C84944" stroke-width="3.2"/><path d="M238 229 Q262 238 288 227" fill="none" stroke="#FFABA0" stroke-width="9" stroke-linecap="round"/><path d="M262 239 l8 16 18 3 -13 12 3 18 -16-9 -16 9 3-18 -13-12 18-3Z" fill="#FFF0C9"/></g>
  <g fill="none" stroke="#FFF4C7" stroke-width="4" stroke-linecap="round"><path class="p-wind-2" d="M292 318 Q359 340 410 323"/><path class="p-wind-1" d="M165 317 Q111 339 69 327"/></g>
  <g fill="#FFF6D9"><circle cx="196" cy="94" r="7"/><circle cx="230" cy="77" r="4"/><circle cx="330" cy="101" r="5"/></g>
  <text x="210" y="180" font-size="22" font-weight="900" fill="#276A63">again!</text>`);

/* 5 · The Rainy Day Rainbow */
const UMBRELLA_DEFS = `<clipPath id="pUmbrellaClip"><path d="M-103 0 C-95 -104 95 -104 103 0Z"/></clipPath>`;
function rainbowUmbrella(x, y, scale = 1, cls = "") {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}">
    <path d="M0 -7 V99 Q0 119 -17 119 Q-29 119 -29 105" fill="none" stroke="#8B5A46" stroke-width="8" stroke-linecap="round"/>
    <g clip-path="url(#pUmbrellaClip)"><rect x="-108" y="-110" width="36" height="115" fill="#EF6D68"/><rect x="-72" y="-110" width="36" height="115" fill="#F6B34B"/><rect x="-36" y="-110" width="36" height="115" fill="#F7DA63"/><rect x="0" y="-110" width="36" height="115" fill="#62BC9D"/><rect x="36" y="-110" width="36" height="115" fill="#64B6DF"/><rect x="72" y="-110" width="36" height="115" fill="#9786D8"/></g>
    <path d="M-103 0 Q-52 -16 0 0 Q52 -16 103 0" fill="none" stroke="#FFF7E6" stroke-width="5" stroke-linecap="round"/>
    <circle cx="0" cy="-89" r="7" fill="#FFF8E5" stroke="#E0A447" stroke-width="2"/>
  </g></g>`;
}

function rainyGarden(inner, { dark = true, drops = true, puddle = false } = {}) {
  return frame("rainbow-picture", `<defs>${SKY_DEFS}${UMBRELLA_DEFS}</defs>
    <rect width="520" height="400" fill="url(#pDay)"/>
    <path d="M0 261 Q136 198 259 253 T520 230 L520 400 L0 400Z" fill="#88CDA1"/><path d="M0 322 Q169 271 317 314 T520 294 L520 400 L0 400Z" fill="#65BC8A"/>
    ${dark ? `<g class="p-rain-clouds" opacity=".95"><ellipse cx="128" cy="76" rx="105" ry="43" fill="#8398B1"/><circle cx="91" cy="43" r="44" fill="#91A7BE"/><circle cx="154" cy="31" r="56" fill="#A4B7CA"/><circle cx="203" cy="58" r="36" fill="#8EA5BC"/><ellipse cx="393" cy="82" rx="100" ry="40" fill="#8CA3B9"/><circle cx="364" cy="49" r="45" fill="#9CB0C4"/><circle cx="425" cy="43" r="46" fill="#93A9BE"/></g>` : ""}
    ${!dark ? `<circle cx="430" cy="77" r="72" fill="url(#pGlow)"/><circle cx="430" cy="77" r="36" fill="#FFD15A" class="p-sun"/>` : ""}
    ${puddle ? `<ellipse cx="254" cy="345" rx="146" ry="31" fill="#85D4EB"/><ellipse cx="254" cy="343" rx="128" ry="24" fill="#51B6DA" opacity=".75"/>` : ""}
    ${drops ? `<g fill="#8FD7F5"><path class="p-rain-drop" d="M65 121q-5 10 0 15q6-5 0-15Z"/><path class="p-rain-drop" style="animation-delay:.25s" d="M150 143q-5 10 0 15q6-5 0-15Z"/><path class="p-rain-drop" style="animation-delay:.55s" d="M225 116q-5 10 0 15q6-5 0-15Z"/><path class="p-rain-drop" style="animation-delay:.1s" d="M298 149q-5 10 0 15q6-5 0-15Z"/><path class="p-rain-drop" style="animation-delay:.7s" d="M369 125q-5 10 0 15q6-5 0-15Z"/><path class="p-rain-drop" style="animation-delay:.4s" d="M445 159q-5 10 0 15q6-5 0-15Z"/></g>` : ""}
    ${inner}`);
}

function bunnyCharacter(x, y, scale = 1, cls = "", earsUp = true) {
  const ears = earsUp
    ? `<ellipse cx="-20" cy="-77" rx="15" ry="44" transform="rotate(-10 -20 -77)" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2.5"/><ellipse cx="21" cy="-82" rx="15" ry="45" transform="rotate(11 21 -82)" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2.5"/><ellipse cx="-20" cy="-75" rx="6" ry="27" transform="rotate(-10 -20 -75)" fill="#F7C3D2"/><ellipse cx="21" cy="-80" rx="6" ry="28" transform="rotate(11 21 -80)" fill="#F7C3D2"/>`
    : `<ellipse cx="-28" cy="-56" rx="15" ry="41" transform="rotate(-53 -28 -56)" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2.5"/><ellipse cx="29" cy="-58" rx="15" ry="42" transform="rotate(56 29 -58)" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2.5"/><ellipse cx="-36" cy="-54" rx="6" ry="26" transform="rotate(-53 -36 -54)" fill="#F7C3D2"/><ellipse cx="37" cy="-56" rx="6" ry="27" transform="rotate(56 37 -56)" fill="#F7C3D2"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}">
    ${ears}<ellipse cx="0" cy="20" rx="42" ry="47" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2.5"/>
    <circle cx="-15" cy="5" r="4" fill="#473B48"/><circle cx="15" cy="5" r="4" fill="#473B48"/><circle cx="-14" cy="3.7" r="1.3" fill="#FFF"/><circle cx="16" cy="3.7" r="1.3" fill="#FFF"/>
    <path d="M-5 16 Q0 21 5 16" fill="none" stroke="#B67486" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="0" cy="13" rx="4" ry="3" fill="#F1A3B7"/>
    <ellipse cx="-28" cy="17" rx="7" ry="4.5" fill="#F8B4C8" opacity=".65"/><ellipse cx="28" cy="17" rx="7" ry="4.5" fill="#F8B4C8" opacity=".65"/>
    <ellipse cx="-24" cy="57" rx="13" ry="9" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2"/><ellipse cx="24" cy="57" rx="13" ry="9" fill="#FFFDFB" stroke="#D5CBDD" stroke-width="2"/>
  </g></g>`;
}

RENDERERS["rainbow-umbrella/drip"] = () => rainyGarden(`
  <g fill="#7ACB8D"><path d="M61 313 q6-30 12 0Z"/><path d="M454 307 q6-27 11 0Z"/></g>
  <g fill="#F7B0C2"><circle cx="101" cy="314" r="8"/><circle cx="138" cy="327" r="6"/><circle cx="420" cy="323" r="7"/></g>
  <g fill="#FFE07A"><circle cx="106" cy="314" r="3.5"/><circle cx="422" cy="323" r="3"/></g>
  <g class="p-float-slow"><text x="150" y="226" font-size="18" font-weight="900" fill="#34667A">drip… drop…</text></g>`);

RENDERERS["rainbow-umbrella/umbrella"] = () => rainyGarden(`
  <g class="p-umbrella-open" style="transform-origin:256px 208px">${rainbowUmbrella(256, 218, 1.12)}</g>
  <g fill="#D8F5FF"><circle class="p-water-bead" cx="143" cy="288" r="5"/><circle class="p-water-bead" style="animation-delay:.3s" cx="374" cy="272" r="4"/><circle class="p-water-bead" style="animation-delay:.55s" cx="392" cy="303" r="5"/></g>
  <g fill="#FFEFB0"><path class="p-sparkle" d="M109 145 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3Z"/></g>`);

RENDERERS["rainbow-umbrella/bunny"] = () => rainyGarden(`
  <path d="M283 245 Q382 170 477 243 Q399 209 296 254Z" fill="#58AD7D"/><path d="M283 245 Q368 219 477 243" fill="none" stroke="#3D8F69" stroke-width="4"/>
  ${bunnyCharacter(368, 274, .83, "p-bunny-shiver", false)}
  <g class="p-float-slow"><rect x="63" y="134" width="145" height="55" rx="24" fill="#FFF9F2" opacity=".95"/><text x="86" y="169" font-size="24" font-weight="900" fill="#386F83">achoo!</text></g>
  <g fill="#B7EDFF"><circle class="p-water-bead" cx="429" cy="290" r="3.5"/><circle class="p-water-bead" style="animation-delay:.3s" cx="321" cy="300" r="3"/></g>`);

RENDERERS["rainbow-umbrella/share"] = () => rainyGarden(`
  <g class="p-float-slow">${rainbowUmbrella(255, 146, 1.26)}</g>
  ${bunnyCharacter(288, 290, .88, "p-bunny-happy", true)}
  <g class="p-heart-float"><path d="M145 219 C130 206 122 195 130 185 C137 176 146 180 145 189 C144 180 153 176 160 185 C168 195 160 206 145 219Z" fill="#FF8FA0"/></g>
  <g fill="#D9F6FF"><circle class="p-water-bead" cx="112" cy="292" r="4"/><circle class="p-water-bead" style="animation-delay:.4s" cx="444" cy="280" r="4"/></g>`);

RENDERERS["rainbow-umbrella/splash"] = () => rainyGarden(`
  ${bunnyCharacter(286, 240, .8, "p-bunny-jump", true)}
  <g fill="none" stroke="#D7F6FF" stroke-width="5" stroke-linecap="round"><path class="p-splash-drop" d="M189 286 Q135 265 121 223"/><path class="p-splash-drop" style="animation-delay:.22s" d="M365 280 Q415 257 432 219"/><path class="p-splash-drop" style="animation-delay:.4s" d="M255 267 Q233 226 241 185"/></g>
  <g fill="#D9F7FF"><circle class="p-water-bead" cx="123" cy="220" r="6"/><circle class="p-water-bead" style="animation-delay:.25s" cx="431" cy="214" r="5"/><circle class="p-water-bead" style="animation-delay:.45s" cx="239" cy="181" r="5"/></g>
  <text x="172" y="359" font-size="24" font-weight="900" fill="#E4FAFF" letter-spacing=".12em">SPLASH!</text>`, { puddle: true, drops: true });

RENDERERS["rainbow-umbrella/rainbow"] = () => rainyGarden(`
  <path class="p-cloud-drift" d="M64 140 Q110 100 159 128 Q188 100 220 135Z" fill="#E1EDF9" opacity=".9"/>
  <g fill="none" stroke-width="17" stroke-linecap="round">
    <path class="p-rainbow-arc" pathLength="1" d="M103 290 Q260 75 419 290" stroke="#EF6B6B"/>
    <path class="p-rainbow-arc" style="animation-delay:.15s" pathLength="1" d="M123 290 Q260 102 399 290" stroke="#F7B244"/>
    <path class="p-rainbow-arc" style="animation-delay:.3s" pathLength="1" d="M143 290 Q260 129 379 290" stroke="#F6DC62"/>
    <path class="p-rainbow-arc" style="animation-delay:.45s" pathLength="1" d="M163 290 Q260 156 359 290" stroke="#68C69A"/>
    <path class="p-rainbow-arc" style="animation-delay:.6s" pathLength="1" d="M183 290 Q260 183 339 290" stroke="#64B5DF"/>
    <path class="p-rainbow-arc" style="animation-delay:.75s" pathLength="1" d="M203 290 Q260 210 319 290" stroke="#9989D8"/>
  </g>
  ${cloud(99, 291, .8, "p-cloud-drift", .95)}${cloud(420, 293, .8, "p-cloud-drift-slow", .95)}
  <g class="p-float-slow"><text x="193" y="70" font-size="24" font-weight="900" fill="#2A667D">a rainbow!</text></g>`, { dark: false, drops: false });

RENDERERS["rainbow-umbrella/friends"] = () => rainyGarden(`
  <g fill="none" stroke-width="11" stroke-linecap="round" opacity=".9"><path class="p-rainbow-arc" pathLength="1" d="M116 239 Q260 81 404 239" stroke="#EF6B6B"/><path class="p-rainbow-arc" style="animation-delay:.15s" pathLength="1" d="M135 239 Q260 106 385 239" stroke="#F7B244"/><path class="p-rainbow-arc" style="animation-delay:.3s" pathLength="1" d="M154 239 Q260 131 366 239" stroke="#F6DC62"/><path class="p-rainbow-arc" style="animation-delay:.45s" pathLength="1" d="M173 239 Q260 156 347 239" stroke="#68C69A"/><path class="p-rainbow-arc" style="animation-delay:.6s" pathLength="1" d="M192 239 Q260 183 328 239" stroke="#64B5DF"/><path class="p-rainbow-arc" style="animation-delay:.75s" pathLength="1" d="M211 239 Q260 210 309 239" stroke="#9989D8"/></g>
  ${bunnyCharacter(257, 288, .8, "p-bunny-happy", true)}
  <g class="p-heart-float"><path d="M361 228 C346 215 338 204 346 194 C353 185 362 189 361 198 C360 189 369 185 376 194 C384 204 376 215 361 228Z" fill="#FF8FA0"/></g>
  <g class="p-heart-float" style="animation-delay:.7s"><path d="M135 209 C125 200 120 193 125 187 C129 181 135 184 135 190 C135 184 141 181 145 187 C150 193 145 200 135 209Z" fill="#FFA7A7"/></g>`, { dark: false, drops: false });

function snowField(inner, { dusk = false } = {}) {
  const flakes = [[47, 58, .7, 0], [119, 67, .45, .7], [197, 43, .55, 1.3], [279, 72, .5, .4], [357, 47, .6, 1.8], [458, 63, .7, 1.0], [77, 172, .4, 2.1], [411, 170, .5, 1.6], [161, 132, .38, .2], [331, 117, .38, 2.4]];
  return `<defs>${SKY_DEFS}</defs>
    <rect width="520" height="400" fill="url(#${dusk ? "pDusk" : "pSnowSky"})"/>
    <circle cx="431" cy="76" r="45" fill="#FFF6E3" opacity=".8"/>
    <path d="M0 251 Q120 191 260 244 T520 216 L520 400 L0 400Z" fill="#D3E7F7"/><path d="M0 301 Q147 239 296 296 T520 274 L520 400 L0 400Z" fill="#F5FAFF"/>
    <g fill="#7299B3" opacity=".6"><path d="M69 266 l24 -68 24 68Z"/><path d="M91 227 l17 -49 17 49Z" fill="#93BCD4"/><path d="M414 246 l24 -65 24 65Z"/><path d="M101 274 l19 -58 19 58Z" fill="#90B5CD"/></g>
    <g fill="#FFFFFF">${flakes.map(([x, y, s, d]) => `<circle class="p-snowflake" cx="${x}" cy="${y}" r="${4 * s}" style="animation-delay:-${d}s"/>`).join("")}</g>
    ${inner}`;
}

function foxCharacter(x, y, scale = 1, cls = "", mood = "happy") {
  const eyes = mood === "sleep"
    ? `<path d="M-19 -15 Q-13 -9 -7 -15 M9 -15 Q15 -9 21 -15" fill="none" stroke="#4B3028" stroke-width="2.6" stroke-linecap="round"/>`
    : `<circle cx="-13" cy="-13" r="3.2" fill="#3D2A27"/><circle cx="15" cy="-13" r="3.2" fill="#3D2A27"/><circle cx="-12" cy="-14" r="1" fill="#FFF"/><circle cx="16" cy="-14" r="1" fill="#FFF"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}">
    <path d="M36 22 Q92 36 75 74 Q52 91 32 57Z" fill="#E68342"/><path d="M74 71 Q62 90 43 78 L49 62 Q64 66 74 71Z" fill="#FFF9F0"/>
    <ellipse cx="0" cy="28" rx="45" ry="49" fill="#E78745"/><path d="M-40 -12 L-27 -82 L-4 -35Z" fill="#E78745"/><path d="M18 -35 L42 -82 L50 -12Z" fill="#E78745"/><path d="M-32 -30 L-27 -65 L-15 -35Z" fill="#FFE3D3"/><path d="M29 -35 L40 -65 L43 -28Z" fill="#FFE3D3"/>
    <path d="M-49 -9 Q-6 -41 49 -10 Q40 31 0 45 Q-38 32 -49 -9Z" fill="#EE914D"/><path d="M-36 4 Q-23 29 0 45 Q22 29 36 4 Q0 23 -36 4Z" fill="#FFF9EF"/>
    <ellipse cx="0" cy="24" rx="10" ry="7" fill="#47332F"/><ellipse cx="-1" cy="22" rx="3" ry="2" fill="#FFF"/><path d="M0 31 Q-7 39 -14 33 M0 31 Q7 39 14 33" fill="none" stroke="#5A3B32" stroke-width="2" stroke-linecap="round"/>
    ${eyes}<ellipse cx="-30" cy="13" rx="6" ry="4" fill="#F68C86" opacity=".5"/><ellipse cx="32" cy="13" rx="6" ry="4" fill="#F68C86" opacity=".5"/>
  </g></g>`;
}

function mittenCharacter(x, y, scale = 1, cls = "", rotate = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})"><g class="${cls}">
    <path d="M-18 39 Q-30 27 -25 6 L-21 -29 Q-19 -40 -9 -38 Q-1 -36 -3 -25 L-3 -6 L21 -8 Q37 -8 36 7 Q35 21 20 24 L-2 30 L-4 47 Q-11 53 -18 39Z" fill="#E85D5D" stroke="#BD4444" stroke-width="2.5"/>
    <rect x="-24" y="32" width="25" height="15" rx="5" fill="#FFF0DC"/><path d="M-9 -26 Q0 -25 5 -22" stroke="#FFB4A8" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g></g>`;
}

function snowmanCharacter(x, y, scale = 1, cls = "") {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}">
    <ellipse cx="0" cy="48" rx="65" ry="52" fill="#F8FDFF" stroke="#C8E0F0" stroke-width="3"/><circle cx="0" cy="-17" r="43" fill="#FBFEFF" stroke="#C8E0F0" stroke-width="3"/><circle cx="-1" cy="-70" r="31" fill="#FFFFFF" stroke="#C8E0F0" stroke-width="3"/>
    <path d="M-31 -76 L-66 -87" stroke="#855733" stroke-width="5" stroke-linecap="round"/><path d="M29 -76 L64 -90" stroke="#855733" stroke-width="5" stroke-linecap="round"/>
    <circle cx="-11" cy="-79" r="4" fill="#3C4D59"/><circle cx="9" cy="-79" r="4" fill="#3C4D59"/><polygon points="-2,-67 27,-62 -2,-57" fill="#F28B45"/>
    <g fill="#3C4D59"><circle cx="0" cy="15" r="4.5"/><circle cx="0" cy="35" r="4.5"/><circle cx="0" cy="55" r="4.5"/></g>
    <path d="M-38 -44 Q0 -18 38 -44 L34 -57 Q0 -35 -34 -57Z" fill="#5FA9CF"/><path d="M20 -45 L35 -12 L22 -7 L7 -39Z" fill="#6FB6D9"/>
    <path d="M-28 -91 L28 -91 L23 -122 Q0 -135 -23 -122Z" fill="#4E7DAA"/><path d="M-36 -90 H36" stroke="#91B9D9" stroke-width="10" stroke-linecap="round"/><rect x="-24" y="-112" width="48" height="8" fill="#F5C258"/>
    <path d="M-16 -63 Q-4 -56 9 -64" fill="none" stroke="#7AA5C0" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  </g></g>`;
}

RENDERERS["fox-mitten/snow"] = () => frame("fox-mitten-snow", snowField(`
  ${foxCharacter(206, 225, 1.08, "p-fox-happy", "happy")}
  <path d="M270 283 Q346 232 417 155" fill="none" stroke="#D5EEFF" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 11" opacity=".95"/>
  <g class="p-mitten-fly">${mittenCharacter(398, 151, 1.05, "", 31)}</g>
  <g class="p-wind-1" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M310 210 Q384 188 462 130"/><path d="M349 235 Q407 208 472 167"/></g>
  <g class="p-float-slow"><text x="58" y="113" font-size="18" font-weight="900" fill="#3C6F92">whoosh!</text></g>`));

RENDERERS["fox-mitten/search"] = () => frame("fox-mitten-search", snowField(`
  <g class="p-snow-bush"><ellipse cx="369" cy="304" rx="114" ry="51" fill="#5F9B9D"/><circle cx="300" cy="270" r="49" fill="#79B4B5"/><circle cx="359" cy="249" r="53" fill="#8CC4C2"/><circle cx="423" cy="265" r="46" fill="#71A9AC"/><g fill="#F6FCFF"><ellipse cx="302" cy="236" rx="38" ry="18"/><ellipse cx="364" cy="214" rx="46" ry="20"/><ellipse cx="424" cy="234" rx="34" ry="16"/><ellipse cx="333" cy="258" rx="31" ry="14"/><ellipse cx="400" cy="254" rx="30" ry="13"/></g><g class="p-mitten-peek">${mittenCharacter(371, 280, .71, "", -11)}</g></g>
  ${foxCharacter(170, 236, .95, "p-fox-search", "happy")}
  <g class="p-question-bubble"><circle cx="278" cy="124" r="34" fill="#FFFFFF" opacity=".94"/><text x="262" y="138" font-size="40" font-weight="900" fill="#507A99">?</text></g>
  <g class="p-float-slow"><text x="52" y="109" font-size="15" fill="#4C7894" font-weight="800">what is hiding?</text></g>`));

RENDERERS["fox-mitten/mitten"] = () => frame("fox-mitten-mitten", snowField(`
  ${foxCharacter(268, 213, 1.23, "p-fox-happy", "happy")}
  <g class="p-mitten-hug">${mittenCharacter(174, 219, .82, "", -18)}</g>
  <g class="p-heart-float"><path d="M371 126 C356 113 348 102 356 92 C363 83 372 87 371 96 C370 87 379 83 386 92 C394 102 386 113 371 126Z" fill="#FF8BA0"/></g>
  <g class="p-sparkle" fill="#FFE393"><path d="M99 122 l3 8 8 3 -8 3 -3 8 -3-8 -8-3 8-3Z"/><path style="animation-delay:.4s" d="M429 157 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5-6 -6-2.5 6-2.5Z"/></g>
  <text x="294" y="109" font-size="20" font-weight="900" fill="#3C6B88">warm again!</text>`));

RENDERERS["fox-mitten/warm"] = () => frame("fox-mitten-warm", snowField(`
  <circle cx="259" cy="220" r="128" fill="url(#pGlow)" opacity=".85"/>
  ${foxCharacter(262, 224, 1.12, "p-fox-cozy", "sleep")}
  <g class="p-scarf"><path d="M206 203 Q263 233 320 202 L314 224 Q261 251 211 225Z" fill="#F28D9A" stroke="#D87586" stroke-width="2"/><path d="M298 219 Q310 266 288 295 L269 287 Q292 254 274 225Z" fill="#F5A1AD" stroke="#D87586" stroke-width="2"/><g stroke="#FFE2DF" stroke-width="3" opacity=".9"><path d="M229 215 l4 17"/><path d="M252 225 l1 15"/><path d="M287 223 l-4 17"/></g></g>
  <g class="p-snowflake-soft" fill="#FFFFFF"><circle cx="97" cy="159" r="4"/><circle cx="412" cy="151" r="5"/><circle cx="145" cy="255" r="3"/><circle cx="395" cy="281" r="3.5"/></g>
  <g class="p-heart-float"><path d="M150 132 C137 121 130 112 137 103 C143 95 151 98 150 106 C149 98 157 95 163 103 C170 112 163 121 150 132Z" fill="#FF92A0"/></g>
  <text x="304" y="124" font-size="20" font-weight="900" fill="#3B6B85">warm…</text>`));

RENDERERS["fox-mitten/snowman"] = () => frame("fox-mitten-snowman", snowField(`
  ${snowmanCharacter(359, 264, .75, "p-snowman-pop")}
  ${foxCharacter(151, 259, .82, "p-fox-happy", "happy")}
  <g class="p-snowball-roll"><circle cx="245" cy="318" r="26" fill="#F9FDFF" stroke="#C9E0EF" stroke-width="3"/></g>
  <g class="p-sparkle" fill="#FFE59B"><path d="M273 129 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3Z"/><path style="animation-delay:.4s" d="M439 152 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4-6 -6-2.4 6-2.4Z"/></g>
  <text x="323" y="112" font-size="17" font-weight="900" fill="#3B6B88">our snowman!</text>`));

RENDERERS["fox-mitten/friend"] = () => frame("fox-mitten-friend", snowField(`
  ${snowmanCharacter(374, 260, .76, "p-snowman-soft")}
  ${foxCharacter(157, 253, .88, "p-fox-happy", "happy")}
  <g class="p-heart-float"><path d="M270 179 C255 166 247 155 255 145 C262 136 271 140 270 149 C269 140 278 136 285 145 C293 155 285 166 270 179Z" fill="#FF8BA0"/></g>
  <g class="p-heart-float" style="animation-delay:.8s"><path d="M227 271 C220 264 216 258 220 253 C223 248 228 250 227 255 C226 250 231 248 234 253 C238 258 234 264 227 271Z" fill="#FFB2B5"/></g>
  <g class="p-float-slow"><text x="52" y="99" font-size="18" font-weight="900" fill="#3E6E8A">friends keep us warm</text></g>`, { dusk: true }));


export function renderPictureScene(pictureKey) {
  const renderer = RENDERERS[pictureKey];
  if (!renderer) {
    return frame("Coco 的动画绘本", `<rect width="520" height="400" fill="#FFE9B8"/><text x="260" y="210" text-anchor="middle" font-size="22" font-weight="900" fill="#28614E">Turn the page…</text>`);
  }
  const content = renderer();
  return String(content).trimStart().startsWith("<div") ? content : frame(pictureKey, content);
}

export const PICTURE_SCENE_KEYS = Object.keys(RENDERERS);

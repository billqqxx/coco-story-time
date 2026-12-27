/* Generated from the original Coco artwork in legacy-classic.html. All artwork is local. */

const wrapSvg = (inner, viewBox = "0 0 100 100", cls = "w-full h-full") =>
  `<svg viewBox="${viewBox}" class="${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const UI_ICONS = {
  sun: wrapSvg(`<circle cx="50" cy="50" r="21" fill="#FBBF24"/><g stroke="#F59E0B" stroke-width="7" stroke-linecap="round"><line x1="50" y1="10" x2="50" y2="20"/><line x1="50" y1="80" x2="50" y2="90"/><line x1="10" y1="50" x2="20" y2="50"/><line x1="80" y1="50" x2="90" y2="50"/><line x1="22" y1="22" x2="29" y2="29"/><line x1="71" y1="71" x2="78" y2="78"/><line x1="78" y1="22" x2="71" y2="29"/><line x1="29" y1="71" x2="22" y2="78"/></g>`),
  cards: wrapSvg(`<rect x="14" y="22" width="52" height="62" rx="10" fill="#93C5FD" transform="rotate(-8 40 53)"/><rect x="34" y="16" width="52" height="66" rx="10" fill="#3B82F6"/><circle cx="60" cy="43" r="11" fill="#FDE68A"/><rect x="44" y="62" width="32" height="6" rx="3" fill="#FFFFFF"/>`),
  ear: wrapSvg(`<path d="M52 16c-20 0-32 15-32 34 0 14 8 24 14 31 5 6 12 8 18 5 7-3 9-12 7-18-2-6-9-9-11-16-2-7 1-16 10-16 8 0 13 6 13 14 0 5-2 9-4 12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="52" cy="46" r="6" fill="currentColor"/>`),
  heart: wrapSvg(`<path d="M50 86C20 66 10 46 10 31 10 18 20 10 32 10c8 0 15 4 18 11 3-7 10-11 18-11 12 0 22 8 22 21 0 15-10 35-40 55z" fill="#F43F5E"/>`),
  book: wrapSvg(`<path d="M12 22c14-6 28-4 38 6v54c-10-10-24-12-38-6V22z" fill="#34D399"/><path d="M88 22c-14-6-28-4-38 6v54c10-10 24-12 38-6V22z" fill="#10B981"/><line x1="50" y1="28" x2="50" y2="82" stroke="#065F46" stroke-width="4"/>`),
  music: wrapSvg(`<path d="M38 72V26l40-10v46" fill="none" stroke="#8B5CF6" stroke-width="8" stroke-linejoin="round"/><circle cx="28" cy="74" r="12" fill="#A78BFA"/><circle cx="68" cy="64" r="12" fill="#7C3AED"/>`),
  chat: wrapSvg(`<path d="M16 24c0-7 6-12 13-12h42c7 0 13 5 13 12v34c0 7-6 12-13 12H42L22 86V70h-1c-3 0-5-5-5-12V24z" fill="#F97316"/><circle cx="37" cy="41" r="5" fill="#FFF"/><circle cx="50" cy="41" r="5" fill="#FFF"/><circle cx="63" cy="41" r="5" fill="#FFF"/>`),
  star: wrapSvg(`<path d="M50 8l12.4 25.2L90 37.2 70 56.7l4.7 27.5L50 71.2 25.3 84.2 30 56.7 10 37.2l27.6-4z" fill="#FBBF24" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/>`),
  mic: `<svg viewBox="0 0 24 24" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
  speaker: `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>`,
  mute: `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  check: `<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  home: `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  trophy: wrapSvg(`<path d="M30 22h40v22c0 13-9 22-20 22s-20-9-20-22V22z" fill="#FBBF24"/><path d="M30 28H18c0 14 6 20 14 20" fill="none" stroke="#F59E0B" stroke-width="6"/><path d="M70 28h12c0 14-6 20-14 20" fill="none" stroke="#F59E0B" stroke-width="6"/><rect x="44" y="64" width="12" height="14" fill="#D97706"/><rect x="30" y="76" width="40" height="10" rx="4" fill="#B45309"/><path d="M50 31l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1L50 49.5l-7.2 3.9 1.4-8.1-5.9-5.7 8.1-1.2z" fill="#FFFBEB"/>`)
};

/* Teacher Coco (original animated girl teacher; all SVG, no external assets). */
function renderCoco(mood = "idle", sizeClass = "w-28 h-28 sm:w-36 sm:h-36") {
  return `
  <div class="coco-wrap relative select-none ${sizeClass} shrink-0" data-mood="${mood}" role="img" aria-label="Coco，一位亲切、爱听宝宝说话的动画女老师">
    <svg viewBox="0 0 140 140" class="w-full h-full drop-shadow-md" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Soft listening halo -->
      ${mood === "listening" ? `<circle class="coco-listen-ring" cx="70" cy="61" r="59" fill="none" stroke="#F0645A" stroke-width="3.2" stroke-dasharray="8 8" opacity="0.64"><animateTransform attributeName="transform" type="rotate" from="0 70 61" to="360 70 61" dur="8s" repeatCount="indefinite"/></circle>` : ""}
      <ellipse cx="70" cy="131" rx="36" ry="6" fill="rgba(31,75,64,0.14)"/>

      <!-- Hair behind the face: soft cocoa bunches -->
      <g class="coco-hair-back">
        <circle cx="30" cy="55" r="12" fill="#6C4133"/>
        <circle cx="110" cy="55" r="12" fill="#6C4133"/>
        <path d="M38 64 C35 34 51 18 70 18 C90 18 106 34 102 65 L101 86 C94 92 87 86 85 77 L55 77 C53 86 46 92 39 86 Z" fill="#6C4133"/>
        <circle cx="40" cy="56" r="2.6" fill="#F4B743"/>
        <circle cx="100" cy="56" r="2.6" fill="#F4B743"/>
        <path d="M45 44 Q55 24 71 23" fill="none" stroke="#A06A50" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
      </g>

      <!-- Neck, dress, collar and little golden bow -->
      <rect x="63" y="79" width="14" height="13" rx="6" fill="#E8B08B"/>
      <path d="M53 89 Q43 95 40 111 L35 131 H105 L100 111 Q97 95 87 89 Z" fill="#0F8176"/>
      <path d="M40 111 Q47 116 46 131 H35 Z" fill="#0B6C64" opacity=".6"/>
      <path d="M100 111 Q93 116 94 131 H105 Z" fill="#0B6C64" opacity=".55"/>
      <path d="M57 90 Q70 101 83 90 L79 103 Q70 109 61 103 Z" fill="#FFF6E4"/>
      <path d="M64 101 Q70 106 76 101" fill="none" stroke="#E2C7A0" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M62 109 H78" stroke="#63BCAF" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
      <g class="coco-neck-bow">
        <path d="M70 96 L60 91 L60 101 Z" fill="#F5B744"/>
        <path d="M70 96 L80 91 L80 101 Z" fill="#F5B744"/>
        <circle cx="70" cy="96" r="2.8" fill="#D9911C"/>
      </g>

      <!-- Hanging arms (used while talking and listening) -->
      <g class="coco-arms-default">
        <g class="coco-arm-left">
          <path d="M50 97 Q38 103 34 115" fill="none" stroke="#159589" stroke-width="10" stroke-linecap="round"/>
          <circle cx="33" cy="117" r="5.2" fill="#F5C8A7"/>
        </g>
        <g class="coco-arm-right">
          <path d="M90 97 Q102 103 106 115" fill="none" stroke="#159589" stroke-width="10" stroke-linecap="round"/>
          <circle cx="107" cy="117" r="5.2" fill="#F5C8A7"/>
        </g>
      </g>

      <!-- Raised, waving arms for a happy story moment -->
      <g class="coco-arms-cheer">
        <g class="coco-arm-cheer-left">
          <path d="M50 98 Q34 87 21 66" fill="none" stroke="#159589" stroke-width="10" stroke-linecap="round"/>
          <circle cx="19" cy="63" r="5.5" fill="#F5C8A7"/>
        </g>
        <g class="coco-arm-cheer-right">
          <path d="M90 98 Q106 87 119 66" fill="none" stroke="#159589" stroke-width="10" stroke-linecap="round"/>
          <circle cx="121" cy="63" r="5.5" fill="#F5C8A7"/>
        </g>
      </g>

      <!-- Head -->
      <g class="coco-head">
        <ellipse cx="46.5" cy="61" rx="4.4" ry="6.4" fill="#F4C3A0"/>
        <ellipse cx="93.5" cy="61" rx="4.4" ry="6.4" fill="#F4C3A0"/>
        <ellipse cx="70" cy="57" rx="23" ry="26" fill="#F6CDAE"/>

        <!-- Soft chestnut fringe and side locks -->
        <path d="M46 59 C43 36 55 25 70 25 C87 25 97 38 94 59 C88 49 82 45 77 39 C69 49 57 52 46 59 Z" fill="#6C4133"/>
        <path d="M49 49 C53 33 62 28 70 27 C61 31 57 37 55 44 Z" fill="#A06A50" opacity=".64"/>
        <path d="M46 59 C43 69 45 78 49 84 C46 74 49 67 52 62 Z" fill="#6C4133"/>
        <path d="M94 59 C97 69 95 78 91 84 C94 74 91 67 88 62 Z" fill="#6C4133"/>
        <path d="M89 31 l2.5 5 5.6 .8 -4 3.9 .9 5.6 -5-2.6 -5 2.6 .9-5.6 -4-3.9 5.6-.8z" fill="#F5B744" stroke="#D78F1C" stroke-width=".7" stroke-linejoin="round"/>

        <!-- Eyebrows -->
        <path d="M54 49 Q59 46.3 64 49" fill="none" stroke="#6C4133" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M76 49 Q81 46.3 86 49" fill="none" stroke="#6C4133" stroke-width="1.7" stroke-linecap="round"/>

        <!-- Open, bright eyes -->
        <g class="coco-eye-open">
          <g class="coco-eye-lid">
            <ellipse cx="59" cy="58" rx="4.9" ry="6.2" fill="#3B2A27"/>
            <circle cx="60.8" cy="55.8" r="1.8" fill="#FFFFFF"/>
            <circle cx="57.7" cy="60.5" r=".9" fill="#FFFFFF"/>
            <path d="M53.2 55 Q58.8 51 64.8 54.7" fill="none" stroke="#3B2A27" stroke-width="1.35" stroke-linecap="round"/>
          </g>
          <g class="coco-eye-lid">
            <ellipse cx="81" cy="58" rx="4.9" ry="6.2" fill="#3B2A27"/>
            <circle cx="82.8" cy="55.8" r="1.8" fill="#FFFFFF"/>
            <circle cx="79.7" cy="60.5" r=".9" fill="#FFFFFF"/>
            <path d="M75.2 54.7 Q81.2 51 86.8 55" fill="none" stroke="#3B2A27" stroke-width="1.35" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Closed eyes for resting -->
        <g class="coco-eye-sleep">
          <path d="M53.5 59 Q59 63.8 64.5 59" fill="none" stroke="#3B2A27" stroke-width="2" stroke-linecap="round"/>
          <path d="M75.5 59 Q81 63.8 86.5 59" fill="none" stroke="#3B2A27" stroke-width="2" stroke-linecap="round"/>
        </g>

        <!-- Nose, rosy cheeks, small smile that moves while Coco speaks -->
        <path d="M68.6 64.5 Q70 66 71.4 64.5" fill="none" stroke="#D38D73" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="51.5" cy="68" rx="5" ry="3" fill="#EE8A86" opacity=".42"/>
        <ellipse cx="88.5" cy="68" rx="5" ry="3" fill="#EE8A86" opacity=".42"/>
        <g class="coco-mouth">
          <path class="coco-mouth-smile" d="M63.5 72 Q70 78.4 76.5 72" fill="none" stroke="#A43D52" stroke-width="2.3" stroke-linecap="round"/>
          <g class="coco-mouth-talk">
            <ellipse cx="70" cy="74" rx="5.4" ry="4.2" fill="#9E354A"/>
            <path d="M66.8 75.6 Q70 78.4 73.2 75.6" fill="none" stroke="#F2909B" stroke-width="1.8" stroke-linecap="round"/>
          </g>
        </g>
      </g>

      <!-- Zzz for resting -->
      <g class="coco-zzz">
        <text x="105" y="35" font-size="11" font-weight="900" fill="#5B8FE0">Z</text>
        <text x="112" y="26" font-size="8" font-weight="900" fill="#7FA9EA">z</text>
      </g>

      <!-- Little stars for a happy moment -->
      <g class="coco-sparkles">
        <path d="M18 25 l2.2 4.5 4.9 .7 -3.5 3.5 .8 4.9 -4.4-2.3 -4.4 2.3 .8-4.9 -3.5-3.5 4.9-.7z" fill="#F5B744"/>
        <path d="M121 20 l1.6 3.3 3.6 .5 -2.6 2.6 .6 3.6 -3.2-1.7 -3.2 1.7 .6-3.6 -2.6-2.6 3.6-.5z" fill="#EF746A"/>
        <circle cx="111" cy="35" r="2" fill="#5BBDAF"/>
      </g>
    </svg>
  </div>`;
}

/* Bespoke Vector Illustrations for All 56 Vocabulary Words */
const WORD_ART = {
  // Day 1: Animals
  dog: wrapSvg(`<circle cx="50" cy="54" r="30" fill="#D97706"/><ellipse cx="22" cy="48" rx="11" ry="22" transform="rotate(18 22 48)" fill="#92400E"/><ellipse cx="78" cy="48" rx="11" ry="22" transform="rotate(-18 78 48)" fill="#92400E"/><ellipse cx="50" cy="64" rx="18" ry="14" fill="#FEF3C7"/><circle cx="38" cy="48" r="5" fill="#1E293B"/><circle cx="62" cy="48" r="5" fill="#1E293B"/><circle cx="40" cy="46" r="1.8" fill="#FFF"/><circle cx="64" cy="46" r="1.8" fill="#FFF"/><ellipse cx="50" cy="58" rx="7" ry="5" fill="#1E293B"/><path d="M44 68q6 7 12 0" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="73" rx="4.5" ry="5.5" fill="#FB7185"/>`),
  cat: wrapSvg(`<polygon points="22,42 26,14 46,30" fill="#FB923C"/><polygon points="78,42 74,14 54,30" fill="#FB923C"/><polygon points="27,38 29,22 41,31" fill="#FECDD3"/><polygon points="73,38 71,22 59,31" fill="#FECDD3"/><ellipse cx="50" cy="56" rx="31" ry="27" fill="#FDBA74"/><circle cx="38" cy="52" r="5" fill="#1E293B"/><circle cx="62" cy="52" r="5" fill="#1E293B"/><circle cx="40" cy="50" r="1.8" fill="#FFF"/><circle cx="64" cy="50" r="1.8" fill="#FFF"/><polygon points="45,60 55,60 50,66" fill="#F43F5E"/><g stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="58" x2="34" y2="61"/><line x1="18" y1="67" x2="34" y2="65"/><line x1="82" y1="58" x2="66" y2="61"/><line x1="82" y1="67" x2="66" y2="65"/></g><path d="M44 69q6 5 12 0" fill="none" stroke="#7C2D12" stroke-width="2.8" stroke-linecap="round"/>`),
  duck: wrapSvg(`<ellipse cx="52" cy="64" rx="28" ry="20" fill="#FDE047"/><circle cx="38" cy="37" r="18" fill="#FDE047"/><path d="M12 40q10-8 16 0q-6 10-16 0z" fill="#F97316"/><circle cx="34" cy="34" r="4" fill="#1E293B"/><circle cx="35.5" cy="32.5" r="1.4" fill="#FFF"/><path d="M48 59q14-8 24 4q-12 12-24-4z" fill="#FACC15"/><path d="M76 58l12-10-4 14z" fill="#FDE047"/><path d="M22 86q16-6 28 0q16-6 28 0" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>`),
  cow: wrapSvg(`<ellipse cx="20" cy="40" rx="12" ry="6" transform="rotate(-20 20 40)" fill="#F3F4F6" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="80" cy="40" rx="12" ry="6" transform="rotate(20 80 40)" fill="#F3F4F6" stroke="#D1D5DB" stroke-width="2"/><rect x="24" y="24" width="52" height="54" rx="24" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="36" cy="35" rx="11" ry="8" fill="#1F2937"/><ellipse cx="66" cy="42" rx="9" ry="7" fill="#1F2937"/><ellipse cx="50" cy="66" rx="24" ry="16" fill="#FBCFE8"/><circle cx="39" cy="48" r="4.5" fill="#1E293B"/><circle cx="61" cy="48" r="4.5" fill="#1E293B"/><ellipse cx="42" cy="65" rx="3.5" ry="4.5" fill="#BE185D"/><ellipse cx="58" cy="65" rx="3.5" ry="4.5" fill="#BE185D"/><path d="M31 25q-4-10 4-12" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/><path d="M69 25q4-10-4-12" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>`),
  pig: wrapSvg(`<polygon points="22,42 20,18 42,28" fill="#F472B6"/><polygon points="78,42 80,18 58,28" fill="#F472B6"/><circle cx="50" cy="54" r="31" fill="#F9A8D4"/><circle cx="36" cy="46" r="4.5" fill="#1E293B"/><circle cx="64" cy="46" r="4.5" fill="#1E293B"/><ellipse cx="50" cy="62" rx="16" ry="11" fill="#F472B6"/><ellipse cx="44" cy="62" rx="3.5" ry="4.5" fill="#831843"/><ellipse cx="56" cy="62" rx="3.5" ry="4.5" fill="#831843"/><ellipse cx="26" cy="57" rx="5" ry="3.5" fill="#FB7185" opacity="0.7"/><ellipse cx="74" cy="57" rx="5" ry="3.5" fill="#FB7185" opacity="0.7"/>`),
  sheep: wrapSvg(`<circle cx="34" cy="36" r="16" fill="#F3F4F6"/><circle cx="52" cy="28" r="18" fill="#F9FAFB"/><circle cx="70" cy="38" r="16" fill="#F3F4F6"/><circle cx="74" cy="58" r="15" fill="#F3F4F6"/><circle cx="28" cy="58" r="15" fill="#F3F4F6"/><circle cx="50" cy="70" r="16" fill="#F9FAFB"/><ellipse cx="50" cy="54" rx="20" ry="22" fill="#374151"/><ellipse cx="27" cy="47" rx="8" ry="4.5" transform="rotate(-25 27 47)" fill="#1F2937"/><ellipse cx="73" cy="47" rx="8" ry="4.5" transform="rotate(25 73 47)" fill="#1F2937"/><circle cx="43" cy="50" r="4" fill="#FFF"/><circle cx="57" cy="50" r="4" fill="#FFF"/><circle cx="43" cy="50" r="2" fill="#111"/><circle cx="57" cy="50" r="2" fill="#111"/><path d="M46 61q4 4 8 0" fill="none" stroke="#F9FAFB" stroke-width="2.5" stroke-linecap="round"/>`),
  bird: wrapSvg(`<path d="M18 52c0-18 16-30 34-30 16 0 28 12 28 28 0 18-16 30-34 30-16 0-28-12-28-28z" fill="#38BDF8"/><ellipse cx="50" cy="64" rx="20" ry="13" fill="#E0F2FE"/><path d="M48 45q22-6 30 12q-18 8-30-12z" fill="#0284C7"/><polygon points="20,44 6,50 20,56" fill="#FBBF24"/><circle cx="34" cy="40" r="5" fill="#1E293B"/><circle cx="35.5" cy="38.5" r="1.8" fill="#FFF"/><path d="M76 46l16-10-4 18z" fill="#0284C7"/>`),
  fish: wrapSvg(`<polygon points="72,50 92,30 92,70" fill="#FB923C"/><ellipse cx="44" cy="50" rx="32" ry="22" fill="#F97316"/><path d="M36 30q10-12 22 0" fill="#FBBF24"/><circle cx="28" cy="45" r="5.5" fill="#FFF"/><circle cx="27" cy="45" r="3" fill="#1E293B"/><path d="M48 34q8 16 0 32" fill="none" stroke="#FFEDD5" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="30" r="3.5" fill="#7DD3FC"/><circle cx="19" cy="20" r="5" fill="#7DD3FC"/>`),
  // Day 2: Fruits
  apple: wrapSvg(`<path d="M50 26c0-9 5-16 10-16" fill="none" stroke="#78350F" stroke-width="5" stroke-linecap="round"/><ellipse cx="64" cy="22" rx="13" ry="6" transform="rotate(-24 64 22)" fill="#22C55E"/><path d="M50 30c-14-8-32 4-32 24 0 22 18 36 28 32 4-1 4-1 8 0 10 4 28-10 28-32 0-20-18-32-32-24z" fill="#EF4444"/><ellipse cx="34" cy="49" rx="6" ry="13" transform="rotate(14 34 49)" fill="#FCA5A5" opacity="0.65"/>`),
  banana: wrapSvg(`<path d="M22 68c18 16 52 10 60-36 1-8-6-16-12-16-2 10-6 26-20 38-12 10-22 10-28 14z" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round"/><path d="M70 16l4-6" stroke="#78350F" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="68" r="3.5" fill="#78350F"/>`),
  orange: wrapSvg(`<circle cx="50" cy="54" r="32" fill="#F97316"/><ellipse cx="38" cy="44" rx="7" ry="12" transform="rotate(20 38 44)" fill="#FDBA74" opacity="0.55"/><path d="M50 22c0-7 2-10 5-12" stroke="#15803D" stroke-width="5" stroke-linecap="round"/><ellipse cx="63" cy="20" rx="12" ry="6" transform="rotate(-18 63 20)" fill="#22C55E"/><circle cx="66" cy="58" r="2.2" fill="#C2410C"/><circle cx="56" cy="70" r="2.2" fill="#C2410C"/><circle cx="72" cy="46" r="2" fill="#C2410C"/>`),
  grape: wrapSvg(`<path d="M50 24V12" stroke="#78350F" stroke-width="5" stroke-linecap="round"/><ellipse cx="64" cy="18" rx="12" ry="6" transform="rotate(-18 64 18)" fill="#22C55E"/><circle cx="34" cy="36" r="13" fill="#9333EA"/><circle cx="50" cy="36" r="13" fill="#A855F7"/><circle cx="66" cy="36" r="13" fill="#9333EA"/><circle cx="42" cy="54" r="13" fill="#A855F7"/><circle cx="58" cy="54" r="13" fill="#7E22CE"/><circle cx="50" cy="72" r="13" fill="#9333EA"/><circle cx="46" cy="32" r="3" fill="#E9D5FF"/><circle cx="38" cy="50" r="3" fill="#E9D5FF"/>`),
  strawberry: wrapSvg(`<path d="M50 26C26 26 20 46 28 66c6 14 16 22 22 22s16-8 22-22c8-20 2-40-22-40z" fill="#F43F5E"/><path d="M26 30q12-16 24-6q12-10 24 6q-12 6-24-2q-12 8-24 2z" fill="#22C55E"/><g fill="#FEF08A"><ellipse cx="38" cy="46" rx="2.2" ry="3.5"/><ellipse cx="52" cy="44" rx="2.2" ry="3.5"/><ellipse cx="63" cy="50" rx="2.2" ry="3.5"/><ellipse cx="44" cy="60" rx="2.2" ry="3.5"/><ellipse cx="58" cy="64" rx="2.2" ry="3.5"/><ellipse cx="50" cy="75" rx="2.2" ry="3.5"/></g>`),
  watermelon: wrapSvg(`<path d="M12 42c4 32 22 46 38 46s34-14 38-46H12z" fill="#16A34A"/><path d="M18 42c4 26 18 38 32 38s28-12 32-38H18z" fill="#F0FDF4"/><path d="M22 42c4 22 15 32 28 32s24-10 28-32H22z" fill="#F43F5E"/><g fill="#1E293B"><ellipse cx="37" cy="54" rx="2.5" ry="4"/><ellipse cx="50" cy="58" rx="2.5" ry="4"/><ellipse cx="63" cy="54" rx="2.5" ry="4"/><ellipse cx="44" cy="66" rx="2.2" ry="3.5"/><ellipse cx="57" cy="66" rx="2.2" ry="3.5"/></g>`),
  pear: wrapSvg(`<path d="M50 18V10" stroke="#78350F" stroke-width="5" stroke-linecap="round"/><ellipse cx="62" cy="17" rx="10" ry="5" transform="rotate(-22 62 17)" fill="#22C55E"/><path d="M50 20c-12 0-16 14-18 24-3 12-10 18-10 28 0 12 12 20 28 20s28-8 28-20c0-10-7-16-10-28-2-10-6-24-18-24z" fill="#A3E635"/><ellipse cx="37" cy="66" rx="5" ry="11" transform="rotate(10 37 66)" fill="#ECFCCB" opacity="0.7"/>`),
  mango: wrapSvg(`<path d="M52 22c-20 0-32 20-32 38 0 18 14 28 28 26 22-4 34-26 32-44-2-14-14-20-28-20z" fill="#FBBF24"/><path d="M52 22c12 0 24 6 28 20 1 8-2 17-7 25-6-24-20-36-21-45z" fill="#F97316" opacity="0.75"/><path d="M52 22V12" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="39" cy="48" rx="6" ry="12" transform="rotate(20 39 48)" fill="#FEF3C7" opacity="0.6"/>`),
  // Day 3: Colors & Shapes
  red: wrapSvg(`<path d="M50 14c16 18 30 34 30 48 0 16-14 28-30 28S20 78 20 62c0-14 14-30 30-48z" fill="#EF4444"/><ellipse cx="39" cy="60" rx="5" ry="11" transform="rotate(15 39 60)" fill="#FCA5A5" opacity="0.65"/>`),
  blue: wrapSvg(`<path d="M50 14c16 18 30 34 30 48 0 16-14 28-30 28S20 78 20 62c0-14 14-30 30-48z" fill="#3B82F6"/><ellipse cx="39" cy="60" rx="5" ry="11" transform="rotate(15 39 60)" fill="#BFDBFE" opacity="0.65"/>`),
  yellow: wrapSvg(`<path d="M50 14c16 18 30 34 30 48 0 16-14 28-30 28S20 78 20 62c0-14 14-30 30-48z" fill="#FACC15"/><ellipse cx="39" cy="60" rx="5" ry="11" transform="rotate(15 39 60)" fill="#FEF9C3" opacity="0.8"/>`),
  green: wrapSvg(`<path d="M50 14c16 18 30 34 30 48 0 16-14 28-30 28S20 78 20 62c0-14 14-30 30-48z" fill="#22C55E"/><ellipse cx="39" cy="60" rx="5" ry="11" transform="rotate(15 39 60)" fill="#BBF7D0" opacity="0.65"/>`),
  pink: wrapSvg(`<path d="M50 14c16 18 30 34 30 48 0 16-14 28-30 28S20 78 20 62c0-14 14-30 30-48z" fill="#F472B6"/><ellipse cx="39" cy="60" rx="5" ry="11" transform="rotate(15 39 60)" fill="#FBCFE8" opacity="0.7"/>`),
  circle: wrapSvg(`<circle cx="50" cy="50" r="34" fill="#38BDF8" stroke="#0284C7" stroke-width="5"/><circle cx="39" cy="46" r="4" fill="#1E293B"/><circle cx="61" cy="46" r="4" fill="#1E293B"/><path d="M40 60q10 9 20 0" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>`),
  star: wrapSvg(`<path d="M50 10l12 25 27 4-20 19 5 27-24-13-24 13 5-27-20-19 27-4z" fill="#FBBF24" stroke="#D97706" stroke-width="4" stroke-linejoin="round"/><circle cx="42" cy="48" r="3.5" fill="#78350F"/><circle cx="58" cy="48" r="3.5" fill="#78350F"/><path d="M44 58q6 5 12 0" fill="none" stroke="#78350F" stroke-width="3.2" stroke-linecap="round"/>`),
  heart: wrapSvg(`<path d="M50 86C20 66 10 46 10 31 10 18 20 10 32 10c8 0 15 4 18 11 3-7 10-11 18-11 12 0 22 8 22 21 0 15-10 35-40 55z" fill="#F43F5E"/><ellipse cx="32" cy="30" rx="6" ry="10" transform="rotate(28 32 30)" fill="#FECDD3" opacity="0.65"/>`),
  // Day 4: Body & Actions
  head: wrapSvg(`<circle cx="50" cy="54" r="30" fill="#FDE68A"/><path d="M22 46c2-20 16-30 28-30s26 10 28 30c-10-10-20-8-28-4-8-4-18-6-28 4z" fill="#78350F"/><circle cx="38" cy="54" r="4" fill="#1E293B"/><circle cx="62" cy="54" r="4" fill="#1E293B"/><path d="M42 66q8 7 16 0" fill="none" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="30" cy="61" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/><ellipse cx="70" cy="61" rx="5" ry="3" fill="#FDA4AF" opacity="0.7"/>`),
  eyes: wrapSvg(`<ellipse cx="31" cy="50" rx="18" ry="22" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/><ellipse cx="69" cy="50" rx="18" ry="22" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/><circle cx="34" cy="51" r="10" fill="#0EA5E9"/><circle cx="66" cy="51" r="10" fill="#0EA5E9"/><circle cx="34" cy="51" r="5" fill="#0F172A"/><circle cx="66" cy="51" r="5" fill="#0F172A"/><circle cx="38" cy="46" r="3.2" fill="#FFF"/><circle cx="70" cy="46" r="3.2" fill="#FFF"/>`),
  nose: wrapSvg(`<circle cx="50" cy="50" r="30" fill="#FEF3C7"/><path d="M50 32c-4 14-12 18-10 26 2 7 18 7 20 0 2-8-6-12-10-26z" fill="#FDBA74" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="56" r="2.5" fill="#92400E"/><circle cx="56" cy="56" r="2.5" fill="#92400E"/>`),
  mouth: wrapSvg(`<path d="M18 46c10-10 24-4 32 0 8-4 22-10 32 0-6 26-20 34-32 34S24 72 18 46z" fill="#E11D48"/><path d="M25 49h50c-4 8-12 10-25 10S29 57 25 49z" fill="#FFFFFF"/><ellipse cx="50" cy="70" rx="14" ry="7" fill="#FB7185"/>`),
  hands: wrapSvg(`<path d="M36 86V52a5 5 0 0 1 10 0v2V34a5 5 0 0 1 10 0v18V30a5 5 0 0 1 10 0v24V38a5 5 0 0 1 10 0v30c0 16-12 24-24 24s-16-6-16-6z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/><path d="M36 62l-12-10a5 5 0 0 1 7-7l12 10z" fill="#FDE68A" stroke="#D97706" stroke-width="3" stroke-linejoin="round"/>`),
  feet: wrapSvg(`<ellipse cx="34" cy="60" rx="14" ry="24" transform="rotate(-10 34 60)" fill="#FDE68A" stroke="#D97706" stroke-width="3"/><circle cx="23" cy="34" r="5" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><circle cx="32" cy="31" r="4" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><circle cx="40" cy="33" r="3.5" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><ellipse cx="66" cy="60" rx="14" ry="24" transform="rotate(10 66 60)" fill="#FDE68A" stroke="#D97706" stroke-width="3"/><circle cx="77" cy="34" r="5" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><circle cx="68" cy="31" r="4" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><circle cx="60" cy="33" r="3.5" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>`),
  clap: wrapSvg(`<g transform="rotate(-16 36 56)"><rect x="24" y="34" width="24" height="44" rx="12" fill="#FCD34D" stroke="#D97706" stroke-width="3"/></g><g transform="rotate(16 64 56)"><rect x="52" y="34" width="24" height="44" rx="12" fill="#FDE68A" stroke="#D97706" stroke-width="3"/></g><g stroke="#F43F5E" stroke-width="4" stroke-linecap="round"><line x1="50" y1="12" x2="50" y2="24"/><line x1="28" y1="18" x2="36" y2="27"/><line x1="72" y1="18" x2="64" y2="27"/></g>`),
  jump: wrapSvg(`<circle cx="50" cy="24" r="11" fill="#FDE68A"/><path d="M50 35v28" stroke="#3B82F6" stroke-width="10" stroke-linecap="round"/><path d="M50 42L26 26M50 42l24-16" stroke="#3B82F6" stroke-width="7" stroke-linecap="round"/><path d="M50 61L32 76M50 61l18 15" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/><path d="M26 88q24-8 48 0" fill="none" stroke="#F59E0B" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>`),
  // Day 5: Family
  mom: wrapSvg(`<circle cx="50" cy="52" r="24" fill="#FDE68A"/><path d="M22 60c0-26 12-40 28-40s28 14 28 40c-6-18-16-24-28-24s-22 6-28 24z" fill="#92400E"/><path d="M26 50c-6 18 0 36 8 40" fill="#92400E"/><path d="M74 50c6 18 0 36-8 40" fill="#92400E"/><circle cx="41" cy="53" r="3.5" fill="#1E293B"/><circle cx="59" cy="53" r="3.5" fill="#1E293B"/><path d="M42 64q8 6 16 0" fill="none" stroke="#E11D48" stroke-width="3.5" stroke-linecap="round"/><circle cx="72" cy="28" r="6" fill="#F43F5E"/>`),
  dad: wrapSvg(`<circle cx="50" cy="54" r="25" fill="#FDE68A"/><path d="M25 46c2-20 14-26 25-26s23 6 25 26c-12-8-38-8-50 0z" fill="#374151"/><circle cx="40" cy="52" r="4" fill="#1E293B"/><circle cx="60" cy="52" r="4" fill="#1E293B"/><rect x="31" y="45" width="18" height="14" rx="4" fill="none" stroke="#0F172A" stroke-width="2.5"/><rect x="51" y="45" width="18" height="14" rx="4" fill="none" stroke="#0F172A" stroke-width="2.5"/><path d="M42 66q8 7 16 0" fill="none" stroke="#92400E" stroke-width="3.5" stroke-linecap="round"/>`),
  grandma: wrapSvg(`<circle cx="50" cy="20" r="11" fill="#CBD5E1"/><circle cx="50" cy="56" r="25" fill="#FDE68A"/><path d="M25 50c2-18 14-24 25-24s23 6 25 24c-10-10-40-10-50 0z" fill="#E2E8F0"/><circle cx="40" cy="55" r="7" fill="none" stroke="#F43F5E" stroke-width="2.5"/><circle cx="60" cy="55" r="7" fill="none" stroke="#F43F5E" stroke-width="2.5"/><circle cx="40" cy="55" r="2.8" fill="#1E293B"/><circle cx="60" cy="55" r="2.8" fill="#1E293B"/><path d="M43 68q7 6 14 0" fill="none" stroke="#BE123C" stroke-width="3" stroke-linecap="round"/>`),
  grandpa: wrapSvg(`<circle cx="50" cy="54" r="25" fill="#FDE68A"/><path d="M25 46c2-16 14-20 25-20s23 4 25 20" fill="none" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/><circle cx="40" cy="52" r="3.5" fill="#1E293B"/><circle cx="60" cy="52" r="3.5" fill="#1E293B"/><path d="M36 65q14 8 28 0" fill="#E2E8F0"/><path d="M43 69q7 6 14 0" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>`),
  baby: wrapSvg(`<circle cx="50" cy="54" r="26" fill="#FEF3C7"/><path d="M50 28c0-10 8-12 8-4" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="52" r="4" fill="#1E293B"/><circle cx="60" cy="52" r="4" fill="#1E293B"/><ellipse cx="30" cy="59" rx="5" ry="3.5" fill="#FDA4AF" opacity="0.8"/><ellipse cx="70" cy="59" rx="5" ry="3.5" fill="#FDA4AF" opacity="0.8"/><circle cx="50" cy="65" r="6" fill="#60A5FA"/><circle cx="50" cy="65" r="3" fill="#DBEAFE"/>`),
  brother: wrapSvg(`<circle cx="50" cy="56" r="24" fill="#FDE68A"/><path d="M24 44c4-18 16-24 28-24 14 0 24 8 26 24z" fill="#3B82F6"/><path d="M50 44h32" stroke="#1D4ED8" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="55" r="3.8" fill="#1E293B"/><circle cx="60" cy="55" r="3.8" fill="#1E293B"/><path d="M41 66q9 7 18 0" fill="none" stroke="#B45309" stroke-width="3.2" stroke-linecap="round"/>`),
  sister: wrapSvg(`<circle cx="24" cy="40" r="10" fill="#78350F"/><circle cx="76" cy="40" r="10" fill="#78350F"/><circle cx="50" cy="54" r="24" fill="#FDE68A"/><path d="M26 48c2-18 14-24 24-24s22 6 24 24c-10-10-38-10-48 0z" fill="#78350F"/><circle cx="40" cy="54" r="3.8" fill="#1E293B"/><circle cx="60" cy="54" r="3.8" fill="#1E293B"/><path d="M42 65q8 7 16 0" fill="none" stroke="#E11D48" stroke-width="3.2" stroke-linecap="round"/><path d="M28 32l8 4-8 4zM72 32l-8 4 8 4z" fill="#F472B6"/>`),
  home: wrapSvg(`<polygon points="50,14 12,46 88,46" fill="#EF4444"/><rect x="22" y="46" width="56" height="40" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/><rect x="42" y="58" width="16" height="28" rx="3" fill="#B45309"/><circle cx="54" cy="73" r="2" fill="#FDE68A"/><rect x="28" y="55" width="10" height="10" rx="2" fill="#38BDF8"/><rect x="62" y="55" width="10" height="10" rx="2" fill="#38BDF8"/>`),
  // Day 6: Weather & Clothes
  sunny: UI_ICONS.sun,
  rainy: wrapSvg(`<path d="M28 52h44a16 16 0 0 0 2-32 22 22 0 0 0-42-4 14 14 0 0 0-4 36z" fill="#94A3B8"/><g stroke="#38BDF8" stroke-width="6" stroke-linecap="round"><line x1="34" y1="62" x2="28" y2="78"/><line x1="52" y1="62" x2="46" y2="78"/><line x1="70" y1="62" x2="64" y2="78"/></g>`),
  cloudy: wrapSvg(`<path d="M26 68h48a18 18 0 0 0 2-36 24 24 0 0 0-46-4 16 16 0 0 0-4 40z" fill="#CBD5E1"/><path d="M32 68h42a13 13 0 0 0 2-26 17 17 0 0 0-34-2 11 11 0 0 0-10 28z" fill="#F8FAFC"/>`),
  windy: wrapSvg(`<g fill="none" stroke="#38BDF8" stroke-width="7" stroke-linecap="round"><path d="M14 38h46c8 0 12-6 10-12s-10-8-14-2"/><path d="M14 54h60c8 0 12 6 10 12s-10 8-14 2"/><path d="M20 70h28c6 0 10 5 8 10"/></g>`),
  hat: wrapSvg(`<path d="M24 58c0-20 12-34 26-34s26 14 26 34z" fill="#F43F5E"/><ellipse cx="50" cy="60" rx="40" ry="12" fill="#BE123C"/><rect x="24" y="50" width="52" height="9" fill="#FBBF24"/>`),
  coat: wrapSvg(`<path d="M36 20l14 10 14-10 22 18-10 14-8-6v38H32V46l-8 6-10-14 22-18z" fill="#0EA5E9" stroke="#0369A1" stroke-width="3" stroke-linejoin="round"/><line x1="50" y1="30" x2="50" y2="84" stroke="#E0F2FE" stroke-width="4"/><circle cx="50" cy="46" r="3" fill="#FBBF24"/><circle cx="50" cy="60" r="3" fill="#FBBF24"/><circle cx="50" cy="74" r="3" fill="#FBBF24"/>`),
  shoes: wrapSvg(`<path d="M14 66c0-10 6-22 16-24l14 18h28c10 0 16 6 16 14v6H14V66z" fill="#F97316"/><rect x="14" y="72" width="74" height="9" rx="4" fill="#FFFFFF"/><line x1="34" y1="48" x2="46" y2="54" stroke="#FFF" stroke-width="4" stroke-linecap="round"/><line x1="40" y1="54" x2="52" y2="60" stroke="#FFF" stroke-width="4" stroke-linecap="round"/>`),
  umbrella: wrapSvg(`<path d="M14 52c0-22 16-36 36-36s36 14 36 36c-12-6-24 0-36-6-12 6-24 0-36 6z" fill="#8B5CF6"/><path d="M50 46v30a8 8 0 0 1-16 0" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="10" x2="50" y2="18" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>`),
  // Day 7: Numbers & Toys
  one: wrapSvg(`<rect x="14" y="14" width="72" height="72" rx="20" fill="#EF4444"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="900" fill="#FFFFFF">1</text>`),
  two: wrapSvg(`<rect x="14" y="14" width="72" height="72" rx="20" fill="#F97316"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="900" fill="#FFFFFF">2</text>`),
  three: wrapSvg(`<rect x="14" y="14" width="72" height="72" rx="20" fill="#22C55E"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="900" fill="#FFFFFF">3</text>`),
  four: wrapSvg(`<rect x="14" y="14" width="72" height="72" rx="20" fill="#3B82F6"/><text x="50" y="68" text-anchor="middle" font-size="52" font-weight="900" fill="#FFFFFF">4</text>`),
  ball: wrapSvg(`<circle cx="50" cy="50" r="34" fill="#FDE047" stroke="#EAB308" stroke-width="3"/><path d="M50 16c18 16 18 52 0 68" fill="none" stroke="#EF4444" stroke-width="10"/><path d="M50 16c-18 16-18 52 0 68" fill="none" stroke="#3B82F6" stroke-width="10"/><circle cx="50" cy="50" r="8" fill="#FFFFFF"/>`),
  car: wrapSvg(`<path d="M22 52l10-20h36l10 20H22z" fill="#60A5FA"/><rect x="12" y="48" width="76" height="24" rx="10" fill="#EF4444"/><rect x="33" y="36" width="14" height="12" rx="3" fill="#E0F2FE"/><rect x="53" y="36" width="14" height="12" rx="3" fill="#E0F2FE"/><circle cx="28" cy="72" r="11" fill="#1E293B"/><circle cx="28" cy="72" r="5" fill="#CBD5E1"/><circle cx="72" cy="72" r="11" fill="#1E293B"/><circle cx="72" cy="72" r="5" fill="#CBD5E1"/><circle cx="82" cy="58" r="4" fill="#FDE047"/>`),
  teddy: wrapSvg(`<circle cx="26" cy="26" r="13" fill="#B45309"/><circle cx="74" cy="26" r="13" fill="#B45309"/><circle cx="26" cy="26" r="7" fill="#FDE68A"/><circle cx="74" cy="26" r="7" fill="#FDE68A"/><circle cx="50" cy="52" r="30" fill="#D97706"/><ellipse cx="50" cy="61" rx="14" ry="11" fill="#FDE68A"/><circle cx="38" cy="46" r="4.5" fill="#1E293B"/><circle cx="62" cy="46" r="4.5" fill="#1E293B"/><ellipse cx="50" cy="57" rx="5" ry="3.8" fill="#78350F"/><path d="M44 65q6 5 12 0" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/><polygon points="50,82 38,76 38,88" fill="#F43F5E"/><polygon points="50,82 62,76 62,88" fill="#F43F5E"/>`),
  kite: wrapSvg(`<path d="M50 10l28 34-28 30-28-30z" fill="#EC4899"/><path d="M50 10l28 34-28 0z" fill="#FBBF24"/><path d="M50 44l-28 0 28 30z" fill="#38BDF8"/><line x1="50" y1="10" x2="50" y2="74" stroke="#FFF" stroke-width="3"/><line x1="22" y1="44" x2="78" y2="44" stroke="#FFF" stroke-width="3"/><path d="M50 74c-8 10 10 14 2 22" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>`)
};

export { UI_ICONS, WORD_ART, renderCoco };

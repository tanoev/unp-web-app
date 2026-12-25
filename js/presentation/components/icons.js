const icons = {
  house: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/></svg>`,
  houseFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L3 9.5V20a1 1 0 001 1h16a1 1 0 001-1V9.5L12 3z"/></svg>`,
  circleDots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><circle cx="5" cy="12" r="2.5"/><circle cx="12" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/><circle cx="8" cy="18" r="2.5"/><circle cx="16" cy="18" r="2.5"/></svg>`,
  person: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0116 0v1"/></svg>`,
  personFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0116 0v1H4z"/></svg>`,
  wineglass: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8l1 9a5 5 0 01-4 4.9V20h3v2H8v-2h3v-4.1A5 5 0 017 11l1-9zm1.5 1.5L9 9.5a3.5 3.5 0 007 0L15.5 3.5h-6z"/></svg>`,
  wineglassFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8l1 9a5 5 0 01-4 4.9V20h3v2H8v-2h3v-4.1A5 5 0 017 11l1-9z"/></svg>`,
  moonStars: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 13.18A8 8 0 1110.82 4a6 6 0 009.18 9.18z"/><circle cx="20" cy="6" r="1.3"/><path d="M16.5 1.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1z"/></svg>`,
  location: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>`,
  locationArrow: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 11.5l19-9.5-9.5 19-2-7.5L3 11.5z"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  calendarFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 2v2H8V2H6v2H4a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h-2zM4 10h16v10H4V10z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`,
  starHalf: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27V2z"/><path d="M12 2v16.27L5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" fill="currentColor" opacity="0.3"/></svg>`,
  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>`,
  magnifyingGlass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="1" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0014 0v-1"/><line x1="12" y1="18" x2="12" y2="23"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg>`,
  bookmarkFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  xmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>`,
  sunMax: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" stroke="none"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></svg>`,
  moonFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z"/><path d="M18 14l.75 2.25L21 17l-2.25.75L18 20l-.75-2.25L15 17l2.25-.75L18 14z" opacity="0.7"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  heartFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2h16v20H4V2zm2 2v16h4v-4h4v4h4V4H6zm2 2h2v2H8V6zm4 0h2v2h-2V6zm-4 4h2v2H8v-2zm4 0h2v2h-2v-2zm-4 4h2v2H8v-2z"/></svg>`,
  personGroup: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="8" r="3.5"/><path d="M1 21v-1c0-3.3 2.7-6 6-6h4c3.3 0 6 2.7 6 6v1H1z"/><circle cx="19" cy="9" r="2.5"/><path d="M17 21v-1c0-1.5-.4-2.9-1.2-4A5 5 0 0123 20v1h-6z" opacity="0.6"/></svg>`,
  crown: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 8l4 4 6-6 6 6 4-4v10H2V8z"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z"/><circle cx="12" cy="13" r="4" fill="var(--color-background, #0A0A0F)"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  creditcard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`,
  paintbrush: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.71 4.04a3.11 3.11 0 00-4.37 0L7.05 13.33a5.09 5.09 0 00-1.37 2.5L4.3 20.3a.75.75 0 00.92.92l4.47-1.38a5.09 5.09 0 002.5-1.37l9.29-9.29a3.11 3.11 0 000-4.37z"/></svg>`,
  questionmark: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 9a3 3 0 015.12 2.13c0 1.37-1.12 2-2.12 2.37V15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1"/></svg>`,
  envelope: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><polyline points="22 6 12 13 2 6" fill="none" stroke="var(--color-background, #0A0A0F)" stroke-width="2"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21"/></svg>`,
  dice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1" fill="currentColor"/><circle cx="16" cy="8" r="1" fill="currentColor"/><circle cx="8" cy="16" r="1" fill="currentColor"/><circle cx="16" cy="16" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>`,
  musicNote: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  drop: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0L12 2.69z"/></svg>`,
  snowflake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="19.07" y1="4.93" x2="4.93" y2="19.07"/></svg>`,
  mugHot: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10h14v7a4 4 0 01-4 4H7a4 4 0 01-4-4v-7z"/><path d="M17 12h2a3 3 0 010 6h-2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 2c0 2 2 3 2 5M11 2c0 2 2 3 2 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`,
  verified: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3.09 1.53L18.5 2l1.47 3.41L23 7.5l-.53 3.41L23 16.5l-3.09 1.53L18.5 22l-3.41-1.47L12 23l-3.09-1.53L5.5 22l-1.47-3.41L1 16.5l.53-3.41L1 7.5l3.09-1.53L5.5 2l3.41 1.47L12 1z"/><polyline points="8 12 11 15 16 9" fill="none" stroke="var(--color-background, #0A0A0F)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  map: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4zm7-2l8 4v14l-8-4V4z"/></svg>`,
  mapFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 23c-4.97 0-9-3.58-9-8 0-3.19 2.13-6.17 3.5-7.56.3-.3.78-.1.78.32V9c0 .83.68 1.5 1.5 1.5S10.3 9.83 10.3 9V3.5c0-.48.37-.84.82-.79C15.26 3.3 21 7.5 21 15c0 4.42-4.03 8-9 8z"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66c.84-2.07 2.1-4.11 4.08-5.57C12 14.73 14.14 14 17 14v3l5-5.5L17 6v2z"/></svg>`,
  cylinder: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="12" cy="5" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 10 10-12h-9l1-10z"/></svg>`,
  faceSmiling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  faceSmilingFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2" fill="none" stroke="var(--color-background, #0A0A0F)" stroke-width="2"/><circle cx="9" cy="9" r="1" fill="var(--color-background, #0A0A0F)"/><circle cx="15" cy="9" r="1" fill="var(--color-background, #0A0A0F)"/></svg>`,
  figureBody: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="4" r="2"/><path d="M15 22V13l2.5-4.5-1.7-1L13 11h-2L8.2 7.5l-1.7 1L9 13v9h2v-5h2v5h2z"/></svg>`,
  partyPopper: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.8 21.75L2.25 18.2l11-11 3.55 3.55-11 11zM18 7l1-3 3-1-3-1-1-3-1 3-3 1 3 1 1 3zm-5 0l.5-1.5L15 5l-1.5-.5L13 3l-.5 1.5L11 5l1.5.5L13 7z"/></svg>`,
  checkmarkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 10"/></svg>`,
  checkmarkCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="9 12 12 15 16 10" fill="none" stroke="var(--color-background, #0A0A0F)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  plusCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16" stroke="var(--color-background, #0A0A0F)" stroke-width="2" stroke-linecap="round"/><line x1="8" y1="12" x2="16" y2="12" stroke="var(--color-background, #0A0A0F)" stroke-width="2" stroke-linecap="round"/></svg>`,
  arrowClockwise: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>`,
  forkKnife: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v8H5V2H3v8c0 1.1.9 2 2 2h2v10h2V12h2c1.1 0 2-.9 2-2V2H7zM19 2v8h-2V2h-2v20h2v-8h2v8h2V2h-2z"/></svg>`,
  squareFill: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="3"/></svg>`,
  bubbleRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>`,
  person3Fill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="8" r="2.5"/><circle cx="19" cy="8" r="2.5"/><path d="M2 21v-1a3 3 0 013-3h2a3 3 0 013 3v1H2z" opacity="0.6"/><path d="M8 21v-2a4 4 0 014-4 4 4 0 014 4v2H8z"/><path d="M14 21v-1a3 3 0 013-3h2a3 3 0 013 3v1h-8z" opacity="0.6"/></svg>`,
  graduationcap: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm0 12.55L5 12.5v-1L12 15l7-3.5v1L12 15.55z"/></svg>`,
  cameraPhoto: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z"/><circle cx="12" cy="12" r="3" fill="var(--color-background, #0A0A0F)"/></svg>`,
  lockFill: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  lockOpenFill: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  starCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M12 6l1.5 3 3.5.5-2.5 2.5.5 3.5L12 14l-3 1.5.5-3.5L7 9.5l3.5-.5L12 6z" fill="var(--color-background, #0A0A0F)"/></svg>`,
  playCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16" fill="var(--color-background, #0A0A0F)"/></svg>`,
  calendarBadgeClock: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="4" width="14" height="16" rx="2"/><line x1="13" y1="2" x2="13" y2="6" stroke="currentColor" stroke-width="2"/><line x1="7" y1="2" x2="7" y2="6" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="16" r="5" fill="currentColor" stroke="var(--color-background, #0A0A0F)" stroke-width="2"/><polyline points="18 14 18 16 19.5 17" fill="none" stroke="var(--color-background, #0A0A0F)" stroke-width="1.5"/></svg>`,
  calendarBadgeCheckmark: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 2v2H8V2H6v2H4a2 2 0 00-2 2v14a2 2 0 002 2h8a7 7 0 01-1-3H4V10h16v1a7 7 0 013 1V6a2 2 0 00-2-2h-2V2h-2z"/><circle cx="18" cy="17" r="5"/><polyline points="16 17 17.5 18.5 20 15.5" fill="none" stroke="var(--color-background,#0A0A0F)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  person2Fill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="3"/><path d="M3 21v-1a6 6 0 0112 0v1H3z"/><circle cx="17" cy="8" r="2.5"/><path d="M15 21v-1c0-1.3.4-2.5 1-3.5a5 5 0 017 3.5v1h-8z" opacity="0.7"/></svg>`,
  personBadgePlus: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="10" cy="7" r="4"/><path d="M2 21v-1a6 6 0 0112 0v1H2z"/><circle cx="20" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="6" x2="20" y2="10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="18" y1="8" x2="22" y2="8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  medalFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="9" r="6"/><path d="M8 14.5L6 22l6-3 6 3-2-7.5"/></svg>`,
  arrowUpCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="8 12 12 8 16 12" fill="none" stroke="var(--color-background,#0A0A0F)" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="8" x2="12" y2="16" stroke="var(--color-background,#0A0A0F)" stroke-width="2" stroke-linecap="round"/></svg>`,
  listBulletCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><line x1="9" y1="8" x2="17" y2="8" stroke="var(--color-background,#0A0A0F)" stroke-width="1.5" stroke-linecap="round"/><line x1="9" y1="12" x2="17" y2="12" stroke="var(--color-background,#0A0A0F)" stroke-width="1.5" stroke-linecap="round"/><line x1="9" y1="16" x2="17" y2="16" stroke="var(--color-background,#0A0A0F)" stroke-width="1.5" stroke-linecap="round"/><circle cx="7" cy="8" r="1" fill="var(--color-background,#0A0A0F)"/><circle cx="7" cy="12" r="1" fill="var(--color-background,#0A0A0F)"/><circle cx="7" cy="16" r="1" fill="var(--color-background,#0A0A0F)"/></svg>`,
  squareAndArrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  starBubbleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/><path d="M12 7l1.2 2.4L16 10l-2 1.9.5 2.6L12 13l-2.5 1.5.5-2.6L8 10l2.8-.6L12 7z" fill="var(--color-background,#0A0A0F)"/></svg>`,
  checkmarkSealFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3.09 1.53L18.5 2l1.47 3.41L23 7.5l-.53 3.41L23 16.5l-3.09 1.53L18.5 22l-3.41-1.47L12 23l-3.09-1.53L5.5 22l-1.47-3.41L1 16.5l.53-3.41L1 7.5l3.09-1.53L5.5 2l3.41 1.47L12 1z"/><polyline points="8 12 11 15 16 9" fill="none" stroke="var(--color-background,#0A0A0F)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
  bubbleLeftFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"/></svg>`,
  paperplane: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>`,
  xmarkCircleFill: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15" stroke="var(--color-background,#0A0A0F)" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="9" x2="15" y2="15" stroke="var(--color-background,#0A0A0F)" stroke-width="2" stroke-linecap="round"/></svg>`,
  building2Fill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 21h18V7l-6-5H9L3 7v14zm5-9h2v2H8v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm-6 4h2v4H8v-4zm3 0h2v4h-2v-4z"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  starFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>`,
  mugFill: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10h14v7a4 4 0 01-4 4H7a4 4 0 01-4-4v-7z"/><path d="M17 12h2a3 3 0 010 6h-2"/></svg>`,
};

const svgParser = new DOMParser();

function parseSVG(raw) {
  if (!raw) return null;
  const full = raw.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  const doc = svgParser.parseFromString(full, 'image/svg+xml');
  return doc.documentElement;
}

export function icon(name, size = 20, className = '') {
  const wrapper = document.createElement('span');
  wrapper.className = `unp-icon ${className}`.trim();
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.style.width = `${size}px`;
  wrapper.style.height = `${size}px`;
  wrapper.style.display = 'inline-flex';
  wrapper.style.alignItems = 'center';
  wrapper.style.justifyContent = 'center';
  wrapper.style.flexShrink = '0';
  const svgEl = parseSVG(icons[name]);
  if (svgEl) {
    svgEl.style.width = '100%';
    svgEl.style.height = '100%';
    wrapper.appendChild(svgEl);
  }
  return wrapper;
}

export function iconHTML(name, size = 20) {
  const raw = icons[name];
  if (!raw) return '';
  const full = raw.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  return `<span class="unp-icon" aria-hidden="true" style="width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">${full}</span>`;
}

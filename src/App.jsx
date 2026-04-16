import { useState, useEffect, useRef } from "react";

const css = `
  :root {
    --bg: #0D0B1E;
    --bg2: #13102A;
    --violet: #7B5EA7;
    --vl: #A97DD1;
    --gold: #C9A84C;
    --gl: #F0D98C;
    --star: #F8F4FF;
    --muted: #A89BC2;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--star); }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(169,125,209,0.3); border-radius: 3px; }

  /* ─── NAVBAR ─────────────────────────────────────────── */
  .header {
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 100;
    background: rgba(13,11,30,0.97);
    backdrop-filter: blur(12px);
    padding: 0 32px;
    height: 60px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0;
  }

  .nav-left, .nav-right {
    display: flex;
    list-style: none;
    align-items: center;
    gap: 0;
    flex: 1;
  }

  .nav-right { justify-content: flex-end; }

  .logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.9rem;
    font-weight: 700;
    background: linear-gradient(135deg, #A97DD1 30%, #FFD700 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    cursor: pointer;
    letter-spacing: 4px;
    text-rendering: optimizeLegibility;
    white-space: nowrap;
    flex-shrink: 0;
    padding: 0 20px;
  }

  .nav-left li, .nav-right li { display: flex; }

  .nav-left button, .nav-right button {
    background: none;
    border: none;
    color: var(--muted);
    font-size: 0.6rem;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    padding: 6px 12px;
    transition: color 0.2s;
    white-space: nowrap;
  }

  .nav-left button:hover, .nav-left button.active,
  .nav-right button:hover, .nav-right button.active { color: var(--star); }

  .nav-left button::after, .nav-right button::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 12px;
    right: 12px;
    height: 2px;
    background: linear-gradient(90deg, #A97DD1, #FFD700);
    transform: scaleX(0);
    transition: transform 0.3s;
  }

  .nav-left button:hover::after, .nav-left button.active::after,
  .nav-right button:hover::after, .nav-right button.active::after { transform: scaleX(1); }

  /* ─── LAYOUT ─────────────────────────────────────────── */
  .page {
    min-height: 100vh;
    padding: 100px 40px 60px;
  }

  .container { max-width: 1200px; margin: 0 auto; }

  .hero {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    min-height: calc(100vh - 60px);
    padding-top: 60px;
  }

  .hero-content { max-width: 700px; animation: fadeIn 1s ease; }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3.5rem, 10vw, 6rem);
    font-weight: 700;
    color: #C9A0DC;
    margin-bottom: 16px;
    letter-spacing: 12px;
    line-height: 1.15;
    display: inline-block;
    padding-bottom: 4px;
  }

  h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    color: var(--star);
    margin-bottom: 16px;
  }

  h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.4rem;
    color: var(--gl);
    margin-bottom: 12px;
  }

  .subtitle {
    font-size: 1.1rem;
    color: rgba(248,244,255,0.7);
    margin-bottom: 12px;
    font-style: italic;
  }

  .desc {
    font-size: 0.9rem;
    color: var(--muted);
    margin-bottom: 32px;
    line-height: 1.8;
    max-width: 500px;
  }

  .label {
    font-size: 0.6rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--vl);
    font-weight: 700;
    margin-bottom: 10px;
    opacity: 0.7;
  }

  /* ─── BUTTONS ─────────────────────────────────────────── */
  .btn {
    padding: 11px 28px;
    border: none;
    border-radius: 40px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-primary {
    background: linear-gradient(135deg, #7B5EA7, #A97DD1);
    color: #fff;
    box-shadow: 0 4px 12px rgba(123,94,167,0.3);
  }

  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(123,94,167,0.5); }

  .btn-secondary {
    background: linear-gradient(135deg, #C9A84C, #FFD700);
    color: #13102A;
    box-shadow: 0 4px 12px rgba(201,168,76,0.3);
  }

  .btn-secondary:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(201,168,76,0.5); }

  .btn-ghost {
    background: transparent;
    color: var(--vl);
    border: 1.5px solid rgba(169,125,209,0.3);
  }

  .btn-ghost:hover { background: rgba(169,125,209,0.08); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* ─── FLOWER GRID ─────────────────────────────────────── */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 12px;
    margin-bottom: 24px;
  }

  .card {
    cursor: pointer;
    border-radius: 12px;
    background: rgba(255,255,255,0.032);
    padding: 14px;
    text-align: center;
    transition: all 0.2s;
    min-height: 140px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .card:hover { transform: translateY(-3px); background: rgba(169,125,209,0.065); }

  .card.selected {
    background: rgba(201,168,76,0.12);
    box-shadow: 0 0 0 2px rgba(201,168,76,0.3);
  }

  .card.selected::after {
    content: '✓';
    position: absolute;
    top: 8px;
    right: 8px;
    color: var(--gl);
    font-size: 1rem;
    font-weight: 700;
  }

  .card img {
    width: 70px;
    height: 70px;
    border-radius: 8px;
    margin-bottom: 8px;
    object-fit: cover;
  }

  .card-name { font-size: 0.75rem; color: var(--star); font-weight: 600; margin-bottom: 4px; }
  .card-meaning { font-size: 0.6rem; color: var(--vl); font-style: italic; opacity: 0.7; }

  /* ─── FORM ────────────────────────────────────────────── */
  .form { display: flex; flex-direction: column; gap: 12px; }

  input, textarea, select {
    padding: 10px 12px;
    background: rgba(255,255,255,0.042);
    border: none;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    color: var(--star);
    font-size: 0.85rem;
    outline: none;
    transition: background 0.2s;
  }

  input:focus, textarea:focus { background: rgba(255,255,255,0.07); }

  textarea {
    resize: vertical;
    min-height: 100px;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
  }

  /* ─── ENVELOPE ────────────────────────────────────────── */
  .envelope-wrap {
    position: sticky;
    top: 100px;
  }

  .envelope-outer {
    position: relative;
    width: 100%;
    max-width: 360px;
    margin: 0 auto;
  }

  .envelope-body {
    background: linear-gradient(170deg, #1d1438 0%, #271845 60%, #1a1036 100%);
    border: 1.5px solid rgba(169,125,209,0.3);
    border-radius: 4px 4px 6px 6px;
    padding: 32px 28px 28px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 16px 40px rgba(0,0,0,0.5);
  }

  .envelope-body::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 0;
    border-left: 180px solid transparent;
    border-right: 180px solid transparent;
    border-top: 90px solid rgba(123,94,167,0.18);
    z-index: 1;
  }

  .envelope-body::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 0;
    border-left: 180px solid transparent;
    border-right: 180px solid transparent;
    border-bottom: 70px solid rgba(169,125,209,0.08);
    z-index: 1;
  }

  .envelope-sides {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }

  .envelope-sides::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 0;
    border-bottom: 120px solid rgba(123,94,167,0.10);
    border-right: 180px solid transparent;
  }

  .envelope-sides::after {
    content: '';
    position: absolute;
    bottom: 0;
    right: 0;
    width: 0;
    height: 0;
    border-bottom: 120px solid rgba(123,94,167,0.10);
    border-left: 180px solid transparent;
  }

  .envelope-content {
    position: relative;
    z-index: 2;
  }

  .seal-circle {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    margin: 0 auto 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(201,168,76,0.08);
    box-shadow: 0 0 12px rgba(201,168,76,0.15);
    overflow: hidden;
  }

  .seal-circle img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .seal-circle .seal-emoji { font-size: 1.8rem; }

  .env-to {
    font-size: 0.6rem;
    color: var(--muted);
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: center;
  }

  .env-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem;
    color: var(--gl);
    margin-bottom: 8px;
    font-style: italic;
    text-align: center;
  }

  .env-flower-tag {
    font-size: 0.72rem;
    color: var(--vl);
    text-align: center;
    margin-bottom: 10px;
    font-style: italic;
  }

  .env-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.9rem;
    color: rgba(248,244,255,0.75);
    font-style: italic;
    text-align: center;
    line-height: 1.7;
    padding: 10px 0;
    border-top: 1px solid rgba(169,125,209,0.12);
    border-bottom: 1px solid rgba(169,125,209,0.12);
    margin: 10px 0;
  }

  .env-from {
    font-size: 0.65rem;
    color: var(--muted);
    text-align: right;
    font-style: italic;
  }

  /* ─── TIMER ───────────────────────────────────────────── */
  .timer { display: flex; flex-direction: column; align-items: center; }

  .timer-ring { position: relative; width: 200px; height: 200px; }

  .timer-time {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
  }

  .timer-num {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.8rem;
    color: var(--star);
    font-weight: 300;
  }

  .timer-phase { font-size: 0.6rem; letter-spacing: 1px; color: var(--vl); text-transform: uppercase; }

  .controls { display: flex; gap: 10px; margin-top: 16px; }

  .duration-presets {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  .preset-pill {
    padding: 6px 14px;
    border-radius: 20px;
    border: 1.5px solid rgba(169,125,209,0.22);
    background: rgba(255,255,255,0.032);
    color: var(--muted);
    font-size: 0.7rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }

  .preset-pill:hover { background: rgba(169,125,209,0.08); color: var(--star); }
  .preset-pill.active {
    background: linear-gradient(135deg, #7B5EA7, #A97DD1);
    border-color: transparent;
    color: #fff;
  }

  .drink-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    background: rgba(255,255,255,0.038);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    margin-bottom: 8px;
  }

  .drink-card:hover { background: rgba(169,125,209,0.06); }

  .drink-card.selected {
    background: rgba(201,168,76,0.075);
    box-shadow: 0 0 0 1.5px var(--gold);
  }

  .drink-img {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .drink-info { flex: 1; }
  .drink-name { font-size: 0.82rem; color: var(--star); font-weight: 600; margin-bottom: 3px; }
  .drink-tagline { font-size: 0.65rem; color: var(--muted); font-style: italic; }
  .drink-check { color: var(--gl); font-weight: 700; font-size: 1rem; }

  /* ─── WELLNESS ────────────────────────────────────────── */
  .wellness-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 16px;
    margin-bottom: 32px;
  }

  .wellness-card {
    background: rgba(255,255,255,0.032);
    border: 1.5px solid rgba(169,125,209,0.1);
    border-radius: 14px;
    padding: 20px;
    cursor: pointer;
    transition: all 0.25s;
  }

  .wellness-card:hover, .wellness-card.expanded {
    transform: translateY(-2px);
    border-color: rgba(169,125,209,0.3);
    background: rgba(169,125,209,0.06);
  }

  .wellness-icon { font-size: 2rem; margin-bottom: 10px; }
  .wellness-title { font-family: 'Cormorant Garamond', serif; font-size: 1.05rem; color: var(--star); margin-bottom: 6px; font-weight: 600; }
  .wellness-desc-short { font-size: 0.75rem; color: var(--muted); line-height: 1.5; }

  .wellness-expanded {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.35s ease, opacity 0.3s;
    opacity: 0;
  }

  .wellness-expanded.open {
    max-height: 300px;
    opacity: 1;
  }

  .wellness-expanded-inner {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid rgba(169,125,209,0.14);
  }

  .wellness-expanded-inner p {
    font-size: 0.8rem;
    color: rgba(248,244,255,0.7);
    line-height: 1.7;
    margin-bottom: 10px;
  }

  .wellness-steps li {
    font-size: 0.75rem;
    color: var(--muted);
    line-height: 1.6;
    margin-left: 16px;
    margin-bottom: 4px;
  }

  /* ─── AFFIRMATION ─────────────────────────────────────── */
  .affirmation-section {
    margin-top: 48px;
    background: linear-gradient(135deg, rgba(123,94,167,0.12), rgba(201,168,76,0.08));
    border: 1.5px solid rgba(169,125,209,0.18);
    border-radius: 16px;
    padding: 32px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .affirmation-section::before {
    content: '✦';
    position: absolute;
    font-size: 8rem;
    color: rgba(169,125,209,0.04);
    top: -10px;
    left: 20px;
    font-family: serif;
  }

  .affirmation-label { font-size: 0.6rem; letter-spacing: 2px; color: var(--vl); text-transform: uppercase; font-weight: 700; margin-bottom: 16px; }

  .affirmation-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.3rem, 3vw, 1.9rem);
    color: var(--star);
    font-style: italic;
    line-height: 1.5;
    margin-bottom: 24px;
    min-height: 60px;
    transition: opacity 0.4s;
  }

  .affirmation-text.fade { opacity: 0; }

  /* ─── JOURNAL ─────────────────────────────────────────── */
  .journal-grid {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 32px;
  }

  .mood-buttons { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }

  .mood-btn {
    padding: 6px 12px;
    border-radius: 20px;
    border: 1.5px solid rgba(169,125,209,0.17);
    background: rgba(255,255,255,0.032);
    color: var(--muted);
    font-size: 0.7rem;
    cursor: pointer;
    transition: all 0.2s;
  }

  .mood-btn.sel {
    background: linear-gradient(135deg, #7B5EA7, #A97DD1);
    border-color: transparent;
    color: #fff;
  }

  .entries {
    background: rgba(255,255,255,0.028);
    border: 1.5px solid rgba(169,125,209,0.15);
    border-radius: 12px;
    padding: 16px;
  }

  .entry {
    border-left: 2px solid var(--vl);
    padding: 12px;
    margin-bottom: 12px;
    background: rgba(255,255,255,0.038);
    border-radius: 8px;
  }

  .entry-time { font-size: 0.6rem; color: var(--muted); margin-bottom: 6px; }
  .entry-text { font-size: 0.8rem; color: rgba(248,244,255,0.7); line-height: 1.5; }

  /* ─── ABOUT ───────────────────────────────────────────── */
  .about-trigger {
    width: 100%;
    padding: 20px;
    background: rgba(255,255,255,0.032);
    border: 1.5px solid rgba(169,125,209,0.18);
    border-radius: 12px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.2s;
  }

  .about-trigger:hover { background: rgba(169,125,209,0.065); }

  .about-content { max-height: 0; overflow: hidden; transition: max-height 0.3s ease; margin-top: 16px; }
  .about-content.open { max-height: 800px; }

  /* ─── MODAL ───────────────────────────────────────────── */
  .modal {
    position: fixed;
    inset: 0;
    background: rgba(13,11,30,0.95);
    backdrop-filter: blur(8px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .modal-box {
    background: linear-gradient(155deg, #1d1438, #271845);
    border: 1.5px solid rgba(169,125,209,0.3);
    border-radius: 12px;
    padding: 36px;
    max-width: 550px;
    max-height: 80vh;
    overflow-y: auto;
    animation: slideUp 0.3s ease;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .modal h3 { margin-bottom: 16px; }
  .modal p { font-size: 0.85rem; color: rgba(248,244,255,0.7); line-height: 1.7; margin-bottom: 12px; }
  .modal h4 { font-family: 'Cormorant Garamond', serif; font-size: 1rem; color: var(--vl); margin-top: 16px; margin-bottom: 8px; }

  /* ─── FOOTER ──────────────────────────────────────────── */
  .footer {
    background: linear-gradient(160deg, #050410, #0A0818);
    border-top: 1px solid rgba(169,125,209,0.15);
    padding: 48px 40px 24px;
    margin-top: 80px;
  }

  .footer-content { max-width: 1200px; margin: 0 auto; }

  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 24px;
    flex-wrap: wrap;
    gap: 32px;
  }

  .footer-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.8rem;
    font-weight: 700;
    background: linear-gradient(135deg, #A97DD1, #FFD700);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 6px;
    letter-spacing: 3px;
  }

  .footer-tagline { font-size: 0.8rem; color: rgba(248,244,255,0.3); font-style: italic; }

  .footer-links { display: flex; gap: 24px; flex-wrap: wrap; }

  .footer-links button {
    background: none;
    border: none;
    color: rgba(248,244,255,0.35);
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.2s;
  }

  .footer-links button:hover { color: var(--vl); }

  .footer-divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(169,125,209,0.1), transparent); margin: 20px 0; }
  .footer-copy { font-size: 0.65rem; color: rgba(248,244,255,0.2); text-align: center; }

  /* ─── RESPONSIVE ──────────────────────────────────────── */
  @media (max-width: 860px) {
    .nav { display: none; }
    .header { padding: 0 16px; }
    .page { padding: 90px 16px 60px; }
    .grid { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); }
    .journal-grid { grid-template-columns: 1fr; }
    .footer-top { flex-direction: column; }
    .footer { padding: 48px 20px 24px; }
  }
`;

// ─── DATA ──────────────────────────────────────────────────────────────────────

const FLOWERS = [
  { id: "sunflower",  name: "Sunflower",  meaning: "Loyalty & warmth",          img: "sunflower.jpg" },
  { id: "ranunculus", name: "Ranunculus", meaning: "Charm & radiance",           img: "ranunculus.jpg" },
  { id: "zinnia",     name: "Zinnia",     meaning: "Lasting affection",          img: "zinnia.jpg" },
  { id: "carnation",  name: "Carnation",  meaning: "Love & admiration",          img: "carnation.jpeg" },
  { id: "anemone",    name: "Anemone",    meaning: "Anticipation & sincerity",   img: "anemone.jpeg" },
  { id: "dahlia",     name: "Dahlia",     meaning: "Elegance & dignity",         img: "dahlia.jpeg" },
  { id: "tulip",      name: "Tulip",      meaning: "Perfect love",               img: "tulip.jpg" },
  { id: "orchid",     name: "Orchid",     meaning: "Rare beauty & strength",     img: "orchid.jpg" },
  { id: "rose",       name: "Rose",       meaning: "Deep love & passion",        img: "rose.jpg" },
  { id: "peony",      name: "Peony",      meaning: "Prosperity & romance",       img: "peony.jpg" },
  { id: "daisy",      name: "Daisy",      meaning: "Innocence & joy",            img: "daisy.jpeg" },
  { id: "lily",       name: "Lily",       meaning: "Purity & devotion",          img: "lily.jpeg" },
];

const DRINKS = [
  { id: "americano",  name: "Americano",  img: "americano.jpeg",  tagline: "Bold, dark & quietly powerful." },
  { id: "matcha",     name: "Matcha",     img: "matcha.jpeg",     tagline: "Earthy calm in every sip." },
  { id: "cappucino", name: "Cappucino", img: "cappucino.jpeg", tagline: "Frothy, warm & deeply cosy." },
  { id: "latte",      name: "Latte",      img: "latte.jpeg",      tagline: "Silky smooth, like a soft hug." },
  { id: "mocha",      name: "Mocha",      img: "mocha.jpg",      tagline: "Chocolate dreams in a cup." },
  { id: "black-tea",  name: "Black Tea",  img: "black-tea.jpeg",  tagline: "Classic, grounding & timeless." },
];

const WELLNESS_DETAILS = [
  {
    icon: "🧘", title: "Breathwork",
    desc: "Anchor yourself in the present with guided breathing.",
    steps: ["Inhale through your nose for 4 counts.", "Hold gently for 4 counts.", "Exhale slowly for 6 counts."]
  },
  {
    icon: "📓", title: "Gratitude Journal",
    desc: "Rewire your brain toward beauty, daily.",
    steps: ["Write 3 specific things you're grateful for.", "Add one reason why each matters to you.", "Close with a kind thought about yourself."]
  },
  {
    icon: "🌙", title: "Evening Wind-Down",
    desc: "A gentle ritual to transition into rest.",
    steps: ["Dim lights 30 minutes before bed.", "Brew a warm herbal tea.", "Write one beautiful thing about today."]
  },
  {
    icon: "🎵", title: "Healing Sounds",
    desc: "Curated frequencies to soothe your nervous system.",
    steps: ["Put on headphones for best effect.", "Close your eyes and let sound wash over you.", "Stay for at least 10 minutes."]
  },
  {
    icon: "☀️", title: "Morning Pages",
    desc: "Free-write before the day starts to clear the fog.",
    steps: ["Before screens, write 3 full pages.", "Don't edit — let thoughts flow freely.", "Repeat daily and watch clarity improve."]
  },
  {
    icon: "🌊", title: "Body Scan",
    desc: "Reconnect with yourself through mindful awareness.",
    steps: ["Lie flat and take 3 deep breaths.", "Move attention slowly from head to toe.", "At each area, notice sensation without judgment."]
  },
];

const AFFIRMATIONS = [
  "I am worthy of deep rest and quiet joy.",
  "My sensitivity is a superpower, not a flaw.",
  "I give myself permission to bloom at my own pace.",
  "I am held by the universe, even in uncertainty.",
  "My presence is enough — I am enough.",
  "I choose softness, even when the world feels sharp.",
  "Today I will be gentle with myself and others.",
  "I release what no longer serves my peace.",
  "Beauty surrounds me when I choose to see it.",
  "I am allowed to take up space and shine fully.",
  "My soul is resilient, my heart is open.",
  "Every breath I take roots me deeper in the present.",
];

const MOODS = ["🌸 Blooming", "☁️ Cloudy", "🌊 Flowing", "🌿 Grounded", "✨ Radiant", "🌙 Gentle", "🔥 Alive", "💤 Tired"];
const DURATION_PRESETS = [1, 5, 10, 15, 20, 25, 30, 45, 60];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Envelope({ flower, card }) {
  const f = FLOWERS.find(x => x.id === flower);
  return (
    <div className="envelope-wrap">
      <p className="label">Preview</p>
      <div className="envelope-outer">
        <div className="envelope-body">
          <div className="envelope-sides" />
          <div className="envelope-content">
            <div className="seal-circle">
              {f
                ? <img src={f.img} alt={f.name} />
                : <span className="seal-emoji">🌸</span>
              }
            </div>
            <p className="env-to">To,</p>
            <p className="env-name">{card.to || "Beloved"}</p>
            {f && <p className="env-flower-tag">— sealed with {f.name.toLowerCase()}, {f.meaning.toLowerCase()} —</p>}
            <p className="env-text">{card.message || "A little warmth, sent with love."}</p>
            <p className="env-from">— {card.from || "You"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Nav({ active, onNav }) {
  const items = [["home","Home"],["letter","Letter"],["cafe","Cafe"],["wellness","Wellness"],["journal","Journal"]];
  return (
    <header className="header">
      <ul className="nav-left">
        {items.map(([id, label]) => (
          <li key={id}><button className={active === id ? "active" : ""} onClick={() => onNav(id)}>{label}</button></li>
        ))}
      </ul>
      <span className="logo">AUREVE</span>
      <ul className="nav-right">
        <li><button className={active === "about" ? "active" : ""} onClick={() => onNav("about")}>About</button></li>
        <li><button className={active === "contact" ? "active" : ""} onClick={() => onNav("contact")}>Contact</button></li>
      </ul>
    </header>
  );
}

function Hero({ onNav }) {
  return (
    <div className="page hero" id="home">
      <div className="hero-content">
        <h1>AUREVE</h1>
        <p className="subtitle">Your Sanctuary for Softness</p>
        <p className="desc" style={{ margin: "0 auto 32px" }}>
          Send meaningful flower letters. Take mindful breaks. Embrace wellness daily. You deserve it.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-secondary" onClick={() => onNav("letter")}>Send a Letter 💌</button>
          <button className="btn btn-primary" onClick={() => onNav("cafe")}>Take a Break ☕</button>
        </div>
      </div>
    </div>
  );
}

function LetterSection() {
  const [step, setStep] = useState(0);
  const [flower, setFlower] = useState(null);
  const [card, setCard] = useState({ to: "", message: "", from: "" });
  const [copied, setCopied] = useState(false);
  const f = FLOWERS.find(x => x.id === flower);

  return (
    <div className="page" id="letter" style={{ background: "linear-gradient(160deg, #0E0B22 0%, #160F2E 100%)" }}>
      <div className="container">
        <p className="label">DigiLetter Studio</p>
        <h2>Send a Letter with a Flower</h2>
        <p className="desc">Choose a bloom that speaks for you. Write from your heart. Seal it with intention.</p>

        {step === 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "20px", lineHeight: "1.7" }}>
                Each flower carries meaning. Select the one that resonates.
              </p>
              <div className="grid">
                {FLOWERS.map(fl => (
                  <div key={fl.id} className={`card ${flower === fl.id ? "selected" : ""}`} onClick={() => setFlower(fl.id)}>
                    <img src={fl.img} alt={fl.name} />
                    <div className="card-name">{fl.name}</div>
                    <p className="card-meaning">{fl.meaning}</p>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" disabled={!flower} onClick={() => setStep(1)}>Continue →</button>
            </div>
            <Envelope flower={flower} card={card} />
          </div>
        )}

        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px", alignItems: "start" }}>
            <div>
              {f && (
                <div style={{ display: "flex", gap: "10px", marginBottom: "20px", padding: "10px 14px", background: "rgba(255,255,255,0.036)", borderRadius: "10px", border: "1.5px solid rgba(169,125,209,0.16)", width: "fit-content" }}>
                  <img src={f.img} alt={f.name} style={{ width: "40px", height: "40px", borderRadius: "6px", objectFit: "cover" }} />
                  <div>
                    <p style={{ fontSize: "0.65rem", color: "var(--vl)", fontWeight: "700", textTransform: "uppercase" }}>{f.name}</p>
                    <p style={{ fontSize: "0.7rem", color: "var(--muted)" }}>{f.meaning}</p>
                  </div>
                </div>
              )}
              <div className="form">
                <div><label className="label">To</label><input type="text" placeholder="Their name..." value={card.to} onChange={e => setCard(p => ({ ...p, to: e.target.value }))} /></div>
                <div><label className="label">Your Letter</label><textarea placeholder="Pour your heart out..." value={card.message} onChange={e => setCard(p => ({ ...p, message: e.target.value }))} /></div>
                <div><label className="label">From</label><input type="text" placeholder="Your name..." value={card.from} onChange={e => setCard(p => ({ ...p, from: e.target.value }))} /></div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
                  <button className="btn btn-secondary" onClick={() => setStep(2)}>Seal 📬</button>
                </div>
              </div>
            </div>
            <Envelope flower={flower} card={card} />
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px", alignItems: "start" }}>
            <div>
              <h3>Letter Sealed ✓</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "16px" }}>
                Share with {card.to || "someone you love"}. A little warmth wrapped in {f?.name.toLowerCase() || "a flower"}.
              </p>
              <div style={{ background: "rgba(255,255,255,0.038)", padding: "12px", borderRadius: "8px", border: "1px solid rgba(169,125,209,0.18)", marginBottom: "12px", fontSize: "0.8rem", color: "var(--gl)", wordBreak: "break-all" }}>
                aureve.app/{(card.to || "beloved").toLowerCase().replace(/\s/g, "-")}
              </div>
              <button className="btn btn-secondary" onClick={() => {
                navigator.clipboard.writeText(`aureve.app/${(card.to || "beloved").toLowerCase().replace(/\s/g, "-")}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}>
                {copied ? "✓ Copied" : "Copy Link"}
              </button>
              <div>
                <button className="btn btn-ghost" onClick={() => { setStep(0); setFlower(null); setCard({ to: "", message: "", from: "" }); }} style={{ marginTop: "10px" }}>
                  Write Another
                </button>
              </div>
            </div>
            <Envelope flower={flower} card={card} />
          </div>
        )}
      </div>
    </div>
  );
}

function CafeSection() {
  const [mins, setMins] = useState(5);
  const [time, setTime] = useState(5 * 60);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [drink, setDrink] = useState(null);
  const ref = useRef(null);

  const total = mins * 60;
  const R = 85;
  const C = 2 * Math.PI * R;
  const offset = C - (time / total) * C;
  const d = DRINKS.find(x => x.id === drink);

  useEffect(() => { if (!running) setTime(mins * 60); }, [mins]);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setTime(t => {
          if (t <= 1) { clearInterval(ref.current); setRunning(false); setDone(true); return 0; }
          return t - 1;
        });
      }, 1000);
    } else clearInterval(ref.current);
    return () => clearInterval(ref.current);
  }, [running]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const reset = () => { clearInterval(ref.current); setRunning(false); setDone(false); setTime(mins * 60); };
  const handlePreset = (m) => { if (!running) { setMins(m); setTime(m * 60); setDone(false); } };

  return (
    <div className="page" id="cafe" style={{ background: "linear-gradient(160deg, #07060F 0%, #0f0c1e 100%)" }}>
      <div className="container">
        <p className="label">Cafe Pomodoro Timer</p>
        <h2>Set Your Break, Sip Something Warm</h2>
        <p className="desc">Choose duration, pick your drink, then press Start to begin.</p>

        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "60px", alignItems: "start" }}>
          {/* Timer */}
          <div className="timer">
            <div className="timer-ring">
              <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="110" cy="110" r={R} fill="none" stroke="rgba(169,125,209,0.07)" strokeWidth="8" />
                <circle cx="110" cy="110" r={R} fill="none"
                  stroke={running ? "#A97DD1" : time === total ? "rgba(169,125,209,0.28)" : "#C9A84C"}
                  strokeWidth="8"
                  strokeDasharray={C}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  style={{ transition: running ? "stroke-dashoffset 1s linear" : "none" }}
                />
              </svg>
              <div className="timer-time">
                <div style={{ fontSize: "2rem", marginBottom: "6px" }}>
                  {d ? <img src={d.img} alt={d.name} style={{ width: "44px", height: "44px", objectFit: "contain" }} /> : "☕"}
                </div>
                <div className="timer-num">{fmt(time)}</div>
                <div className="timer-phase">{running ? "in progress" : time === 0 ? "done ✓" : "ready"}</div>
              </div>
            </div>
            <div className="controls">
              <button className="btn btn-primary" onClick={() => { setDone(false); setRunning(r => !r); }}>{running ? "Pause" : "Start"}</button>
              <button className="btn btn-ghost" onClick={reset}>Reset</button>
            </div>
            {done && (
              <p style={{ marginTop: "16px", color: "var(--gl)", fontSize: "0.85rem", textAlign: "center", fontStyle: "italic" }}>
                Break complete 🌸 You did well.
              </p>
            )}
          </div>

          {/* Controls */}
          <div>
            <p className="label" style={{ marginBottom: "10px" }}>Duration</p>
            <div className="duration-presets">
              {DURATION_PRESETS.map(m => (
                <button key={m} className={`preset-pill ${mins === m ? "active" : ""}`} onClick={() => handlePreset(m)}>
                  {m} min
                </button>
              ))}
            </div>

            <p className="label" style={{ marginTop: "24px", marginBottom: "10px" }}>Your Drink</p>
            {DRINKS.map(dk => (
              <div key={dk.id} className={`drink-card ${drink === dk.id ? "selected" : ""}`} onClick={() => setDrink(dk.id)}>
                <img src={dk.img} alt={dk.name} className="drink-img" />
                <div className="drink-info">
                  <div className="drink-name">{dk.name}</div>
                  <div className="drink-tagline">{dk.tagline}</div>
                </div>
                {drink === dk.id && <span className="drink-check">✓</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WellnessSection() {
  const [open, setOpen] = useState(null);
  const [affIdx, setAffIdx] = useState(0);
  const [fading, setFading] = useState(false);

  const nextAff = () => {
    setFading(true);
    setTimeout(() => {
      setAffIdx(i => (i + 1) % AFFIRMATIONS.length);
      setFading(false);
    }, 400);
  };

  return (
    <div className="page" id="wellness" style={{ background: "linear-gradient(160deg, #0B091A 0%, #130E26 100%)" }}>
      <div className="container">
        <p className="label">Wellness Rituals</p>
        <h2>Small Practices, Big Shifts</h2>
        <p className="desc">Click any ritual to expand and begin. No equipment needed — just you.</p>

        <div className="wellness-grid">
          {WELLNESS_DETAILS.map((w, i) => (
            <div key={i} className={`wellness-card ${open === i ? "expanded" : ""}`} onClick={() => setOpen(open === i ? null : i)}>
              <div className="wellness-icon">{w.icon}</div>
              <div className="wellness-title">{w.title}</div>
              <p className="wellness-desc-short">{w.desc}</p>
              <div className={`wellness-expanded ${open === i ? "open" : ""}`}>
                <div className="wellness-expanded-inner">
                  <p>{w.desc}</p>
                  <ul className="wellness-steps">
                    {w.steps.map((s, j) => <li key={j}>{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="affirmation-section">
          <p className="affirmation-label">Daily Affirmation</p>
          <p className={`affirmation-text ${fading ? "fade" : ""}`}>"{AFFIRMATIONS[affIdx]}"</p>
          <button className="btn btn-primary" onClick={nextAff}>New Affirmation ✦</button>
        </div>
      </div>
    </div>
  );
}

function JournalSection() {
  const [mood, setMood] = useState(null);
  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);

  const save = () => {
    if (!text.trim()) return;
    const entry = {
      mood,
      text,
      time: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    setEntries(prev => [entry, ...prev]);
    setText("");
    setMood(null);
  };

  return (
    <div className="page" id="journal" style={{ background: "linear-gradient(160deg, #080614 0%, #0F0A20 100%)" }}>
      <div className="container">
        <p className="label">Mood Journal</p>
        <h2>Check In With Yourself</h2>
        <p className="desc">A private space to feel, reflect, and release — gently and without judgment.</p>

        <div className="journal-grid">
          <div>
            <p className="label" style={{ marginBottom: "10px" }}>How are you feeling?</p>
            <div className="mood-buttons">
              {MOODS.map(m => (
                <button key={m} className={`mood-btn ${mood === m ? "sel" : ""}`} onClick={() => setMood(m)}>{m}</button>
              ))}
            </div>
            <textarea
              placeholder="Write freely. This is your space..."
              value={text}
              onChange={e => setText(e.target.value)}
              style={{ width: "100%", minHeight: "160px", marginBottom: "12px" }}
            />
            <button className="btn btn-primary" onClick={save} disabled={!text.trim()}>Save Entry ✦</button>
          </div>

          <div className="entries">
            <p className="label" style={{ marginBottom: "12px" }}>Recent Entries</p>
            {entries.length === 0 && (
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontStyle: "italic" }}>
                Your entries will appear here. Begin when you're ready.
              </p>
            )}
            {entries.map((e, i) => (
              <div key={i} className="entry">
                <p className="entry-time">{e.time}{e.mood ? ` · ${e.mood}` : ""}</p>
                <p className="entry-text">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSection() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page" id="about" style={{ background: "linear-gradient(160deg, #090717 0%, #110D24 100%)" }}>
      <div className="container">
        <p className="label">About</p>
        <h2>The Story Behind Aureve</h2>
        <p className="desc">A passion project built with care, for anyone who needs a soft corner online.</p>

        <button className="about-trigger" onClick={() => setOpen(v => !v)}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontStyle: "italic" }}>
            Meet the creator ✦
          </span>
          <span style={{ color: "var(--vl)", transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s", display: "inline-block" }}>▼</span>
        </button>

        <div className={`about-content ${open ? "open" : ""}`}>
          <div style={{ display: "flex", gap: "28px", alignItems: "start", marginBottom: "32px", flexWrap: "wrap" }}>
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #7B5EA7, #4A2070)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.2rem", flexShrink: 0 }}>🌸</div>
            <div>
              <h3 style={{ marginBottom: "4px" }}>Anushka Jaiswal</h3>
              <p className="label" style={{ marginBottom: "12px" }}>Creator & Designer</p>
              <p style={{ fontSize: "0.88rem", color: "rgba(248,244,255,0.65)", lineHeight: "1.8", marginBottom: "10px" }}>
                Aureve was born on a quiet afternoon when I wanted to cheer someone up but didn't know how. I realised that the smallest gestures — a flower, a letter, a mindful pause — carry more weight than we think.
              </p>
              <p style={{ fontSize: "0.88rem", color: "rgba(248,244,255,0.65)", lineHeight: "1.8", marginBottom: "10px" }}>
                I built this as a space that feels like a warm hug online. A place where you can send something meaningful, take a real break, journal your feelings, and practice tiny wellness rituals — all in one soft corner of the internet.
              </p>
              <p style={{ fontSize: "0.88rem", color: "rgba(248,244,255,0.65)", lineHeight: "1.8" }}>
                This project is personal. It's for every person who forgets to take care of themselves while taking care of everyone else. You deserve softness too.
              </p>
            </div>
          </div>

          <p className="label" style={{ marginBottom: "16px" }}>What Aureve offers</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "14px" }}>
            {[
              { icon: "💌", title: "DigiLetter Studio", desc: "Choose a flower that carries meaning and write a heartfelt letter sealed with it. Share a link with someone you love." },
              { icon: "☕", title: "Cafe Break Timer", desc: "Pick your drink, set your duration, and take an intentional rest with a gentle pomodoro-style timer." },
              { icon: "🧘", title: "Wellness Rituals", desc: "Six mindful practices — breathwork, body scans, gratitude journaling and more — with simple how-to steps." },
              { icon: "✦", title: "Daily Affirmations", desc: "A fresh affirmation each time you need one. Small words that quietly shift how you see yourself." },
              { icon: "📓", title: "Mood Journal", desc: "A private space to check in with yourself daily. Track your moods, write freely, and reflect with kindness." },
            ].map((f, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", borderRadius: "12px", padding: "18px" }}>
                <div style={{ fontSize: "1.4rem", marginBottom: "8px" }}>{f.icon}</div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", color: "var(--gl)", marginBottom: "6px", fontWeight: "600" }}>{f.title}</p>
                <p style={{ fontSize: "0.75rem", color: "var(--muted)", lineHeight: "1.6" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactSection({ onModal }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }
  };

  return (
    <div className="page" id="contact" style={{ background: "linear-gradient(160deg, #0B0919 0%, #130E26 100%)" }}>
      <div className="container">
        <p className="label">Get in Touch</p>
        <h2>We'd Love to Hear From You</h2>
        <p className="desc">Have feedback or suggestions?</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
          <div className="form">
            <div><label className="label">Name</label><input type="text" placeholder="Your name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
            <div><label className="label">Email</label><input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} /></div>
            <div><label className="label">Message</label><textarea placeholder="Your message..." value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} /></div>
            <button className="btn btn-secondary" onClick={handleSubmit}>Send ✦</button>
            {sent && <p style={{ color: "var(--gl)", fontSize: "0.8rem", fontWeight: "700" }}>✓ Sent! We'll respond soon.</p>}
          </div>
          <div>
            <button
              onClick={() => setShowInfo(v => !v)}
              style={{ background: "rgba(255,255,255,0.04)", borderRadius: "12px", padding: "16px 20px", width: "100%", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", border: "none", color: "var(--star)", marginBottom: "12px", transition: "background 0.2s" }}
            >
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontStyle: "italic" }}>Contact Info ✦</span>
              <span style={{ color: "var(--vl)", fontSize: "0.9rem", transform: showInfo ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s", display: "inline-block" }}>▼</span>
            </button>
            {showInfo && (
              <div style={{ background: "rgba(255,255,255,0.032)", borderRadius: "12px", padding: "20px", animation: "fadeIn 0.3s ease" }}>
                <p style={{ fontSize: "0.7rem", color: "var(--vl)", textTransform: "uppercase", fontWeight: "700", marginBottom: "6px" }}>Email</p>
                <p className="desc">hello@aureve.app</p>
                <p style={{ fontSize: "0.7rem", color: "var(--vl)", textTransform: "uppercase", fontWeight: "700", marginBottom: "6px", marginTop: "16px" }}>Feedback</p>
                <p className="desc">Share ideas to help us improve. Every suggestion matters.</p>
                <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                  <button className="btn btn-ghost" onClick={() => onModal("privacy")}>Privacy</button>
                  <button className="btn btn-ghost" onClick={() => onModal("terms")}>Terms</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PrivacyModal({ onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <h3>Privacy Policy</h3>
        <p><strong>Last Updated: March 30, 2026</strong></p>
        <p>At Aureve, your privacy matters. This policy explains how we handle your information.</p>
        <h4>What We Collect</h4>
        <p>We collect name, email, and message from the contact form only. DigiLetter and Cafe features don't store personal data unless you choose to share.</p>
        <h4>How We Use It</h4>
        <p>Your info is used only to respond to inquiries and improve our service. We never share with third parties.</p>
        <h4>Security</h4>
        <p>We use industry-standard security. No system is 100% secure, but we work hard to protect you.</p>
        <h4>Your Rights</h4>
        <p>Request, access, or delete your data anytime. Contact hello@aureve.app.</p>
        <button className="btn btn-primary" onClick={onClose} style={{ marginTop: "16px" }}>Close</button>
      </div>
    </div>
  );
}

function TermsModal({ onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <h3>Terms of Service</h3>
        <p><strong>Last Updated: March 30, 2026</strong></p>
        <p>By using Aureve, you agree to these terms.</p>
        <h4>Use</h4>
        <p>You get a limited license to use Aureve for personal purposes. Don't modify, copy, or redistribute content.</p>
        <h4>Conduct</h4>
        <p>Don't use Aureve for unlawful, harmful, or abusive purposes. No harassment, spam, or illegal activity.</p>
        <h4>Disclaimer</h4>
        <p>Aureve is "as is" without warranties. We don't guarantee uninterrupted service.</p>
        <h4>Liability</h4>
        <p>We're not liable for indirect or consequential damages from your use.</p>
        <h4>Changes</h4>
        <p>We can modify these terms anytime. Changes take effect when posted.</p>
        <button className="btn btn-primary" onClick={onClose} style={{ marginTop: "16px" }}>Close</button>
      </div>
    </div>
  );
}

function Footer({ onModal }) {
  const scroll = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-top">
          <div>
            <div className="footer-logo">AUREVE</div>
            <p className="footer-tagline">Your Sanctuary for Softness</p>
          </div>
          <div className="footer-links">
            <button onClick={() => scroll("about")}>About</button>
            <button onClick={() => scroll("contact")}>Contact</button>
            <button onClick={() => onModal("privacy")}>Privacy</button>
            <button onClick={() => onModal("terms")}>Terms</button>
          </div>
        </div>
        <div className="footer-divider" />
        <p className="footer-copy">© 2026 Aureve · Made with 🌸 by Anushka Jaiswal · for everyone in their golden era</p>
      </div>
    </footer>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState("home");
  const [modal, setModal] = useState(null);

  // Inject fonts and CSS once on mount
  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700&family=DM+Sans:wght@300;400;600&display=swap";
    document.head.appendChild(fontLink);

    const sEl = document.createElement("style");
    sEl.textContent = css;
    document.head.appendChild(sEl);

    return () => {
      document.head.removeChild(fontLink);
      document.head.removeChild(sEl);
    };
  }, []);

  const onNav = id => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.3 }
    );
    ["home","letter","cafe","wellness","journal","about","contact"].forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Nav active={active} onNav={onNav} />
      <Hero onNav={onNav} />
      <LetterSection />
      <CafeSection />
      <WellnessSection />
      <JournalSection />
      <AboutSection />
      <ContactSection onModal={setModal} />
      <Footer onModal={setModal} />
      {modal === "privacy" && <PrivacyModal onClose={() => setModal(null)} />}
      {modal === "terms" && <TermsModal onClose={() => setModal(null)} />}
    </>
  );
}

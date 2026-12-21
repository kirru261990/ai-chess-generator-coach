---
name: AI Chess Coach
description: A chess-magazine cover for one player's own mistakes. One result per screen, the board leads, every number carries its denominator.
colors:
  bottle-green: "#0e4d3a"
  masthead-text: "#d3e6dd"
  green-soft: "#e3eee9"
  tangerine: "#f26a21"
  tangerine-hover: "#ff7d36"
  on-tangerine: "#141414"
  mustard: "#f2b705"
  mustard-soft: "#fdf1c9"
  mustard-ink: "#4a3600"
  ink: "#141414"
  text: "#4a5550"
  ground: "#f6f7f4"
  panel: "#ffffff"
  hairline: "#dfe3dd"
  code-bg: "#eef1ec"
  danger: "#b8321f"
  warn: "#8a5c00"
  night-ground: "#121614"
  night-panel: "#1a201d"
  night-hairline: "#2c3531"
  night-text: "#a9b5af"
  night-ink: "#f2f4f1"
  night-green-ink: "#7cc9a8"
  night-green-soft: "#1d3a30"
  night-mustard-soft: "#3a3112"
  night-mustard-ink: "#f6d77a"
  night-danger: "#ff8a75"
  night-warn: "#f2c14e"
  board-light: "#e9eedf"
  board-dark: "#5e8a72"
  verdict-best: "#3a9d5d"
  verdict-good: "#7fae52"
  verdict-book: "#a1744f"
  verdict-slip: "#d8b13a"
  verdict-mistake: "#e58f2a"
  verdict-blunder: "#ca3431"
  threat-red: "#d9534f"
  eval-dark: "#403d39"
  eval-light: "#f0f0f0"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.01em"
  cover-figure:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "88px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1
  label:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.04em"
  title:
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.1em"
    fontWeight: 650
  body:
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  notation:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontWeight: 700
rounded:
  xs: "4px"
  sm: "8px"
  md: "10px"
  pill: "999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "16px"
  xl: "20px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.tangerine}"
    textColor: "{colors.on-tangerine}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.tangerine-hover}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bottle-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.green-soft}"
  masthead:
    backgroundColor: "{colors.bottle-green}"
    textColor: "{colors.masthead-text}"
    height: "64px"
  today-band:
    backgroundColor: "{colors.mustard-soft}"
    textColor: "{colors.ink}"
    padding: "10px 32px"
  card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.md}"
    padding: "16px 18px"
  badge-assisted:
    backgroundColor: "{colors.mustard-soft}"
    textColor: "{colors.mustard-ink}"
    rounded: "{rounded.pill}"
  chip-established:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.bottle-green}"
    rounded: "{rounded.pill}"
  chip-tentative:
    backgroundColor: "{colors.mustard-soft}"
    textColor: "{colors.mustard-ink}"
    rounded: "{rounded.pill}"
  move-badge-best:
    backgroundColor: "{colors.verdict-best}"
    textColor: "{colors.panel}"
    size: "22px"
  move-badge-blunder:
    backgroundColor: "{colors.verdict-blunder}"
    textColor: "{colors.panel}"
    size: "22px"
  eval-bar:
    backgroundColor: "{colors.eval-dark}"
    rounded: "{rounded.xs}"
    width: "30px"
---

# Design System: AI Chess Coach

## Overview

**Creative North Star: "The Magazine Cover"** (chosen 2026-11-17; direction contract in `.impeccable/surfaces/web-src.md`)

Each screen is set like a 1960s–70s chess-magazine cover: one result in big condensed capitals, one action in tangerine, and everything else stepping back. The player always sees where they are (masthead and tabs), the one thing to do next (the mustard Today band), and their key number with its denominator. Method notes, engine settings and version ids wait one tap away under "How this is counted".

The app is a tool used on a laptop after work, so it is Operate mode: familiar controls, quick to scan, no decoration that does not carry a chess fact. The brand shows in a few precise places: the bottle-green masthead and board, the condensed display face, and rates drawn as a rank of eight board squares.

**Key Characteristics:**
- One dominant region per screen: the board on Play and Practice, a cover figure elsewhere.
- One primary action per screen, in tangerine.
- Mustard means "next" or "help": the Today band, the hint stepper, the `assisted` badge.
- Play and Practice are two hard sides: help appears only in Practice (ADR 0005).
- One fixed name per mistake type: Pieces left in danger, Free pieces missed, Threats missed (`GLOSSARY.md`).
- Flat panels with hairlines; no shadows except the move badge.

## Colors

All colours are CSS custom properties in `web/src/index.css`, with a dark set under `prefers-color-scheme: dark`. Pages use the tokens, never raw hex, except the fixed chess palettes below.

### Primary
- **Bottle Green** (#0e4d3a; text role `--green-ink`, #7cc9a8 in dark): the masthead, secondary button text and borders, links, the cover figure, the rank squares, and "right" feedback lines.
- **Tangerine** (#f26a21, hover #ff7d36, text #141414): the one primary action per screen. Never a second tangerine button beside it.

### Secondary
- **Mustard** (#f2b705) with **Mustard Soft** (#fdf1c9) and **Mustard Ink** (#4a3600): the Today band, the wordmark's "COACH", the focus ring, selection, the hint stepper, and the `assisted` badge. Mustard says "next" or "help".

### Neutral
- **Ink** (#141414): headings and headline numbers. **Text** (#4a5550): body and notes.
- **Ground** (#f6f7f4): the page. **Panel** (#ffffff): cards and side panels. **Hairline** (#dfe3dd): every border.
- **Night set:** ground #121614, panel #1a201d, hairline #2c3531, text #a9b5af, ink #f2f4f1.

### Status
- **Danger** (#b8321f; #ff8a75 dark): errors, "what was wrong" lines, the budget-stopped spend line.
- **Warn** (#8a5c00; #f2c14e dark): the spend line near the budget.
- **Threat Red** (#d9534f): the border of the threat box over an 8% red wash.

### Board
- **Board squares:** light #e9eedf, dark #5e8a72 (tournament green), coordinates in #3f6b55 and #e9eedf (`web/src/Board.tsx`).
- **Eval bar:** #f0f0f0 over #403d39. Practice only.
- **Overlays:** red rgba(220, 60, 50, 0.6) on your piece in danger; green on a free piece missed; blue rgba(80, 140, 230, 0.85) for the player's own answer; yellow for the selected square and the last move.

### Verdict palette (fixed)
**Best** #3a9d5d ★, **Good** #7fae52, **Book** #a1744f, **Slip** #d8b13a ?!, **Mistake** #e58f2a ?, **Blunder** #ca3431 ??. Used on the move badge and the feedback card border only.

### Named Rules
**The One Tangerine Rule.** A screen has at most one tangerine button, and it is the thing the player came to do.

**The Mustard Means Next Rule.** Mustard marks the next step or the coach's help. If a Play screen shows mustard (other than the masthead wordmark and focus ring), help has leaked into Play.

**The Fixed Verdict Rule.** The six verdict colours mean a move verdict and nothing else.

**The Contrast Floor.** Body text 4.5:1 and large text 3:1 against its real background, in both themes. Audited on every page on 2026-12-21.

## Typography

**Display:** Barlow Condensed 600/800, self-hosted via `@fontsource/barlow-condensed` (OFL-1.1). Uppercase for page titles (h2), the wordmark, buttons, tabs, badges and section labels.
**Body:** system-ui. **Notation:** ui-monospace, chess moves only.

### Hierarchy
- **Cover figure** (800, 88px, line height 0.9): one result per page, e.g. the conversion rate on Where you lose, with its "n of m" in 30px beside it.
- **Page title** (h2: 800, 34px, uppercase). Play has no visible title; a screen-reader h2 keeps the heading order.
- **Section and card heads** (h3: system 650, 1.1em). The New game panel head uses the display face at 15px.
- **Lede** (`.lede`): one plain sentence under the title saying what the page is for, at most 62ch.
- **Body** (16px / 1.5). Notes 0.9em; small notes 0.8em.
- **Labels** (display 600, 17px, uppercase, 0.04em): buttons and tabs.

## Layout

The masthead (64px, bottle green) carries the wordmark and three groups: **Play / Train / Insights**. Train and Insights show a white sub-tab row (tangerine underline on the current page) and the mustard Today band, which names one next step from `/coach/home`. Play shows neither.

**Play and Practice:** a two-column grid, the board column up to 560px and a side column of at least 260px, 20px apart. The side column holds, top to bottom: status line (state, `assisted` badge, "Practice against Stockfish Level 3"), hint card, Why?, game actions, then the **New game** panel. Nothing sits above the board. Below 860px the grid becomes one column, board first.

**Other pages:** a page head, a lede, then cards in auto-fit columns. Caveats go in a `HowCounted` fold at the foot of the result they qualify.

**Phone (375px):** no page may be wider than the screen (checked on all eight pages, 2026-12-21). The masthead wraps; tab rows scroll sideways inside themselves.

**The Board Beside Rule.** Anything the player must read to act on the position sits in the side column beside the board, never above it.

## Elevation & Depth

Flat. Depth comes from hairlines (1px, 1.5px on cards that carry a verdict) and tonal washes. The only shadow is the small lift under move badges on the board. The checkmate banner is an overlay band (72% black; 88% green on a win).

## Shapes

Small, steady radii: 4px for the eval bar, rank squares and swatches; 8px for buttons and inputs; 10px for cards, the hint card and feedback; full pills for chips, badges and stepper steps; circles for move badges.

## Components

### Buttons
- **Primary:** tangerine fill, ink text, display 800 uppercase, 8px radius. One per screen.
- **Secondary (default):** panel fill, bottle-green text and 1.5px border; green-soft on hover.
- **Quiet:** no border or fill, for minor actions (Resign, My progress).
- Disabled at 45% opacity. Focus: a 3px mustard ring.

### Today band
Mustard-soft strip under the tabs on Train and Insights: "TODAY" in display caps, one sentence, one tangerine button.

### Cover figure and rank (signature)
The page's one number in 88px green capitals with "n of m" beside it, a plain sentence under it, and a rank of eight squares filled in proportion. Shown only when the sample is large enough.

### How this is counted
A `<details>` fold (`web/src/HowCounted.tsx`) with a display-caps summary in green. Holds method, sample-size caveats, engine settings and version ids. Never hides a denominator: the number and its "out of" stay on the face.

### Cards and chips
Panel cards with a hairline and 10px radius. Confidence chips: **Solid sample** (green-soft, solid border), **Early sign** (mustard-soft, dashed border), **Not enough data yet**.

### Assisted badge
Mustard-soft pill with mustard-ink display caps: `ASSISTED`. On every Practice screen and on a Play game where help was used.

### Feedback card, threat box, move badge, eval bar, hint stepper
Unchanged in role from the first system: the feedback card border takes the verdict colour; the threat box is threat red over a red wash; the move badge is a 22px verdict circle at the moved piece's corner; the eval bar is 30px wide beside the board in Practice only; the hint stepper is five pills (Think, Idea, Piece, Why, Move) with the next step ringed in mustard and done steps filled.

## Do's and Don'ts

### Do:
- **Do** give each screen one result and one tangerine action.
- **Do** use the fixed mistake names everywhere a player reads them.
- **Do** put every rate with its denominator on the face, and the method in "How this is counted".
- **Do** keep help visuals (eval bar, move badges, marks, threat box, hints, `assisted`) in Practice only.
- **Do** write for a player rated about 600: plain words, no engine jargon, no version ids up front.
- **Do** check new colours against both themes before shipping.

### Don't:
- **Don't** put settings or chrome above the board.
- **Don't** show developer text to the player: command names, ports, depths, ids, pool sizes.
- **Don't** add a second tangerine button, or use mustard for decoration.
- **Don't** use a verdict colour for anything but a verdict.
- **Don't** add drop shadows to cards or panels.
- **Don't** use monospace for anything but chess moves.

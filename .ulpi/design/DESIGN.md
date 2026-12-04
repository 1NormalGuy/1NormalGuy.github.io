---
project: Yijie Lu academic homepage
register: brand
aesthetic_direction: editorial / monograph ("Research Folio")
color_strategy: restrained warm paper + oxblood accent
design_system: bespoke
design_variance: 3
motion_intensity: 2
visual_density: 6
---

# Locked design language

## Design Read

An editorial academic monograph and research folio: warm paper ground, ink-black serif display typography, tabular monospace numerals and venue labels, hairline horizontal rules, and one disciplined oxblood accent. Every screen must read as the same product if placed side by side.

## Signature

A quiet oxblood-red thread connects the top wordmark dot, section index numerals (`01`–`07`), Roman research-interest counters (`i.`–`iii.`), open-to-internship status indicator, publication venue codes, and subtle link underlines. Publications sit on a `112px` left venue/status rail paired with a clean text folio, tightly cropped panoramic paper figures with click-to-zoom lightbox, and zero-jump disclosure drawers.

## Inspiration & Foundations

- **Research Folio editorial craft**: Sticky 224px researcher profile rail, frosted warm-paper masthead with scroll-spy hairline, generous 88px section cadence, `Newsreader` variable serif display paired with system UI sans and crisp tabular monospace metadata.
- **Existing Yijie Lu homepage**: Preserves the Jekyll/Liquid/Sass stack, full bilingual content (`en` / `zh-CN`), SJTU affiliation, advisor, three research directions, live News/GitHub stars, Duopra/CPE/EVA publications, Internships, Education, Honors, Service, and page-view counter. Only verified facts, portrait (`images/lu-big.jpg`), and links are published.

## Color (locked)

| Role | Hex | Use |
| --- | --- | --- |
| paper (background) | `#fbfaf7` | Page ground, translucent masthead (`rgba(#fbfaf7, .82)`), inverted pill text |
| surface (drawer) | `#f3efe9` | Expanded Abstract / BibTeX disclosure drawers, inline code chips |
| ink | `#1d1b1a` | Primary text, headings, solid pill hover/open fill |
| ink-2 | `#3b3735` | Body paragraphs, news prose, secondary controls |
| muted | `#635c56` | Dates, co-authors, descriptions, inactive language toggle (`>6:1` on paper) |
| faint | `#a39b93` | Micro glyphs, external arrows, dividers (`::before` metadata accents only) |
| accent | `#8c1d2e` | Section numerals, venue labels, active underlines, focus rings, link underlines |
| accent-soft | `#f5ebe8` | Reserved subtle accent tint |
| rule / rule-strong | `#e5dfd6` / `#cfc7bc` | Hairline rules and pill outlines |

## Type (locked)

| Role | Family | Size / line-height | Use |
| --- | --- | --- | --- |
| display | `Newsreader` (self-hosted woff2, Latin + Latin-Ext), `Iowan Old Style`, `Noto Serif SC`, `Source Han Serif SC`, `Songti SC`, serif | `32px/1.1` (`h1`), `30px/1.2` (`h2`), `22px/1.3` (`h3`) | Name, numbered section titles, paper titles, English lead bio (`21px`), motto (`20.5px`) |
| body | `-apple-system, BlinkMacSystemFont, Inter, PingFang SC, Microsoft YaHei, sans-serif` | `16px/1.7` (`17px/1.85` for `zh-CN` lead bio) | Body copy, research descriptions, news, controls; Chinese headings use weight `600` |
| mono | `SF Mono, ui-monospace, JetBrains Mono, Menlo, Consolas, monospace` | `11px`–`12.5px` | Section indices (`01`), dates, venue codes, BibTeX, traffic counters |

Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty` and `max-width: 66ch`. Do not fetch fonts remotely.

## Scales & Interaction (locked)

- **Layout**: `max-width: 1160px`, desktop padding `32px`, `224px` sticky profile rail + `80px` gap + `760px` max content column. Internal grids (`news-list`, `publication`, `education-timeline`, `service-list`) share a aligned `112px` left metadata rail + `24px` gap; honors use a 2-column hairline table; stacks cleanly below `1024px` and `768px`.
- **News plates**: Each News item displays a right-aligned `108×72px` (`3:2`) editorial SVG engraving (`images/news/*.svg`, `88×59px` on mobile, `76×51px` below `400px`) set in the shared warm paper + ink + oxblood palette with `1px rgba(0,0,0,.08)` outline.
- **Publication figures**: Each publication displays a full-column panoramic paper figure (`border-radius: 6px`, `1px rgba(0,0,0,.08)` inner outline) cropped tightly with zero outer white padding, opening a `<dialog class="figure-lightbox">` modal on click.
- **Portrait**: `images/lu-big.jpg` in a `168px` circle (`100px` below `576px`), `object-fit: contain`, paper-ring border (`6px #fbfaf7` + `1px #e5dfd6`) + `1px rgba(0,0,0,.08)` inner outline.
- **Disclosures**: Static HTML keeps native `<details class="publication__details">` for no-JS support; `homepage.js` progressively moves panels into `.publication__drawers` beneath `.publication__resources` so pill positions never shift when toggled, and `Escape` closes the open drawer.
- **Touch targets & motion**: Minimum `40px` hit targets (`>= 44px` on header, language switcher, and profile links) without overlapping wrapped rows. Press uses `scale(0.96)`; transitions specify exact properties; `@media (prefers-reduced-motion: reduce)` disables animations, transitions, and smooth scrolling.

## Voice & Grounding

Plain, collegial, academic. Never invent accomplishments, rankings, author roles, venues, or URLs. Verified labels: `Paper / 论文`, `Project / 主页`, `Code / 代码`, `Models / 模型`, `Abstract / 摘要`, `BibTeX`, `Copy / 复制`, `Copied / 已复制`, `Contact / 联系我`.

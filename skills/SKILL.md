---
name: alexpan-web-patterns
description: Coding patterns and conventions for Alex Pan's personal brand website
version: 1.0.0
source: local-git-analysis
analyzed_commits: 1
---

# alexpan.dev Patterns

## Commit Conventions

- Descriptive English commit messages (not conventional commits)
- Example: `Initial commit: Alex Pan personal brand website`
- Co-authored with Claude when AI-assisted

## Code Architecture

```
.
├── CLAUDE.md       # Project instructions and design principles
├── index.html      # Single-page site (HTML + CSS + JS in one file)
└── skills/         # Generated skill files
```

**Static architecture** — the personal homepage remains in `index.html`. The research section uses static HTML pages with shared CSS and JavaScript under `research/`. No build step and no framework.

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0c0b09` | Primary background |
| `--bg2` | `#131210` | Secondary background |
| `--bg3` | `#1a1814` | Tertiary background |
| `--amber` | `#e8a838` | Primary accent |
| `--amber-dim` | `#a87820` | Dimmed accent |
| `--text` | `#ede8dd` | Primary text |
| `--text-muted` | `#a09383` | Muted text |
| `--text-dim` | `#6b6054` | Dim text |
| `--border` | `#2a2520` | Border color |

### Fonts
- **Headings**: DM Serif Display (serif)
- **Code/Body**: DM Mono (monospace)
- **Chinese text**: Noto Serif SC

### Aesthetic
- Handwritten diary feel, warm and personal
- Film grain overlay (`--grain-opacity: 0.035`)
- Never cold or corporate

## Bilingual (CN/EN)

- `<html lang="zh-CN" data-lang="zh">` with `data-lang` attribute for toggling
- Chinese is the primary language
- Both languages must be maintained in parallel

## Deployment

- Target: **Cloudflare Pages**
- No build step — static HTML served directly

## Hard Rules

1. **Never change** the overall color palette or font direction
2. **Never introduce** frameworks or build tools
3. **Keep it static** — no framework or build step; shared research assets may live under `research/`
4. **Maintain warmth** — diary aesthetic over corporate polish

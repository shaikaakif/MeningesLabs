# Graph Report - MeningesLabs-Website  (2026-12-02)

## Corpus Check
- 52 files · ~60,879 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .css 3, .ico 3, (none) 1)

## Summary
- 306 nodes · 750 edges · 10 communities (8 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `602af571`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- page-content.tsx
- Icon
- voice-content.ts
- icons.tsx
- generate-brand-assets.mjs
- compilerOptions
- next

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 86 edges
2. `next` - 36 edges
3. `PageVisual()` - 19 edges
4. `react` - 17 edges
5. `VoiceFAQ()` - 16 edges
6. `compilerOptions` - 16 edges
7. `whatsappLink()` - 15 edges
8. `VoicePage()` - 14 edges
9. `CallVisual()` - 14 edges
10. `PageContent()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `ConnectSystem()` --calls--> `Icon()`  [EXTRACTED]
  app/connect-system.tsx → app/icons.tsx
- `ProcessRail()` --calls--> `Icon()`  [EXTRACTED]
  app/process-rail.tsx → app/icons.tsx
- `Transformation()` --calls--> `Icon()`  [EXTRACTED]
  app/transformation.tsx → app/icons.tsx
- `AboutPage()` --calls--> `Icon()`  [EXTRACTED]
  app/about/page.tsx → app/icons.tsx
- `Page()` --calls--> `VoicePage()`  [EXTRACTED]
  app/ai-voice-agents/page.tsx → app/voice-page.tsx

## Import Cycles
- None detected.

## Communities (10 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (39): metadata, RootLayout(), viewport, Dropdown, nav, SiteShell(), industryLinks, solutionLinks (+31 more)

### Community 1 - "page-content.tsx"
Cohesion: 0.10
Nodes (37): Asset, assets, BrandAssetsPage(), metadata, rules, ContactBrief(), ContactCTA(), Card (+29 more)

### Community 2 - "Icon"
Cohesion: 0.12
Nodes (35): CapabilityExplorer(), Icon(), metadata, NotFound(), AiPreview(), AnalyticsPreview(), BrowserBar(), items (+27 more)

### Community 3 - "voice-content.ts"
Cohesion: 0.07
Nodes (58): AboutPage(), metadata, principles, agenda, BookDemoPage(), metadata, ContactPage(), faq (+50 more)

### Community 4 - "icons.tsx"
Cohesion: 0.11
Nodes (20): BrandFilm(), formatTime(), capabilities, ConnectSystem(), links, nodes, IconName, paths (+12 more)

### Community 5 - "generate-brand-assets.mjs"
Cohesion: 0.16
Nodes (16): COLORS, ensure(), extractArtwork(), icoHeader(), logoSrc, main(), monogramSrc, out() (+8 more)

### Community 6 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 7 - "next"
Cohesion: 0.12
Nodes (15): metadata, Page(), generateMetadata(), industrySlugs, Page(), metadata, Page(), pages (+7 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Icon()` connect `Icon` to `package.json`, `page-content.tsx`, `voice-content.ts`, `icons.tsx`, `next`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05858585858585859 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `package.json`, `page-content.tsx`, `Icon`, `voice-content.ts`, `icons.tsx`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **Should `page-content.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09574468085106383 - nodes in this community are weakly interconnected._
- **Why does `react` connect `icons.tsx` to `package.json`, `page-content.tsx`, `Icon`, `voice-content.ts`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Icon` be split into smaller, more focused modules?**
  _Cohesion score 0.11948790896159317 - nodes in this community are weakly interconnected._
- **Should `voice-content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06918918918918919 - nodes in this community are weakly interconnected._
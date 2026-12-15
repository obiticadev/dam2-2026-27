# SDD ledger — plan: docs/superpowers/plans/2026-12-15-dystopian-illustrations.md

Pre-flight: tasks 1–3 share style.css; task 4 consumes all three SVG roots and existing presentation checks. No conflicting interfaces.

Ruling: work in the requested project directory — it is entirely untracked user work, absent from a new worktree; the user explicitly requested applying changes here — no branch changes or commits, preserve unrelated work.
Ruling: focused browser regressions live in scripts/check-scenes.mjs rather than growing the existing broad checker — isolates three scene contracts while keeping the full existing suite — both scripts must pass.
Ruling: retain the new scene tests and this ledger; no git-backed scratch cleanup — no commits requested and untracked work must not be discarded.

Tasks 1–3: complete. scripts/check-scenes.mjs failed first for missing cellar/vigilance and distributed participants, then passed all 18 views after implementation. Content checks passed.
Ruling: text collisions measured against rendered text ranges, not full-width heading boxes — heading boxes contain empty space beside the title — prevents false positives without allowing actual text occlusion.
Ruling: surveillance illustration is a landscape strip below the left copy; title reduced from 88px to 76px only on slide 5 — preserves every word and leaves room above the footer.

Task 4 verification:
- Build: PASS.
- Content: PASS, speaker words 175/183/191.
- Full presentation: PASS, 30 screens; contrast, text geometry, keyboard, focus, privacy and local assets.
- Scene regressions: PASS, 18 views on dev and again on compiled preview.
- Preservation: all ten rendered texts identical; MaskArt.vue identical; slide 4 PNG byte-identical.
- Impeccable source detector on three scene components and slides.md: [].
- Normal/reduced Impeccable motion captures: 2, 5 and 7; 9 frames each. Reduced captures have 0 animations and 0 findings. Normal capture warnings are being reviewed against filmstrips rather than assumed to be defects.
- DESIGN.md updated; independent final review: SHIP, no Critical/Important findings.

Ruling: retain the existing preview on 127.0.0.1:4175 (PID 22000) rather than stop or replace a process not started here — it serves the rebuilt dist and passes the suite.
Ruling: leave the dev server on localhost:3032 running as requested for the user's review — local-only URL, available while the server is running.

Task 4: complete — content, build, 30-screen presentation, 18 scene views and preservation checks passed; fresh code and motion review approved shipment.
Final: minor (deferred): rapid-navigation regression checks heading visibility, but could additionally assert scene visibility and settled connection styles after return. Existing full normal/reduced scene checks pass; no observed product defect.
Final: Ruling: physical projector performance and Firefox/Safari remain unverified — evidence covers Edge, three viewport sizes and sampled motion rather than real hardware/all engines — visual performance on those environments may differ.
Final: Ruling: slides 6/8/9 and the counter remain unchanged — explicitly excluded by approved scope — their previously recorded polish issues remain open.
Final: no commits, merge, branch changes or dependency changes made during implementation; user work preserved.

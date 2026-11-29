# T-C Failure Log — D70 (2026-11-29)
- D68: rejected direction — terrain simplification to accommodate PAR. Owner forbids it; retained history, never reuse as default.
- D66/D69: manual support mask and root proxy not semantic ground truth; visual rejection of a mask-passing root on path. D70 replay: 34/34 half-open rectangle mask containment vs 20/34 inclusive. Fix coordinate contract; continue actual visual validation.
- D64/D65: alpha coverage at endpoints not actual bridge end/contact; D64 visual contacts but excess length, D65 A major offset. Use terminal lines, deck corridor and exact actual landmark approach, visual review; do not claim solved.
- D63: terrain cave duplicate and dimension mismatch. Explicit Ground-owned integrated geometry; never redraw it.
- D55–58: furniture/door/wall semantics and nontransparent output. Scene-specific rules; avoid universal rectangular thresholds.
- D70 compiler tests 51/51 synthetic, not generation. It validates metadata strings and gate fields, not the actual files or BOT receipts; caller must establish provenance and actual dual review, do not use fixture for dispatch. No actual Ground/PAR, no BOT, no Godot, no formal map increment. Next hillside village Ground art-only.

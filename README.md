# Mandatory Parking Shadow Tax

**Question:** How much does mandating 1.5 underground parking spaces silently add to the price of every new apartment?

> Concrete construction cost ($5k surface → $65k underground stall) amortized into purchase price and monthly rent across parking mandates.

Part of the open-calculation Tier 3 series (`#334`, `Taboo civic, legal & death math`). Parent scaffold: `NagaraAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/parking-minimum-shadow-housing-cost/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Excludes ongoing garage lighting, ventilation, and security maintenance.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.

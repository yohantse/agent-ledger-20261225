# Agent Ledger

A small, dependency-free calculator for the economics of coding agents. It separates manual and assisted drafting time from human review and rework, then applies a configurable value-capture rate and subtracts seat and API costs.

## Run locally

Serve this directory with any static HTTP server. For example, with Python installed:

    python -m http.server 8080

Open http://localhost:8080. Run the calculation tests with:

    node --test model.test.mjs

## Model

The model assumes 48 working weeks per year and comparable tasks before and after adoption. Positive net capacity is discounted by the capture rate. Negative capacity is valued at the full hourly rate. ROI is net value divided by tool spend and is undefined when spend is zero. Break-even is the gross time reduction per developer per week needed to cover review, rework and spend. Results are estimates, not guaranteed cash savings.

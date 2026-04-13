# API Contracts

This folder contains runtime-validated contracts for frontend-to-backend integration.

Endpoints:
- GET /api/services -> service catalog for world interactions
- GET /api/scenes -> scene metadata for navigation and tooling
- GET /api/hotspots -> interactive scene hotspots for runtime placement

All payloads are validated with zod schemas from contracts.ts.

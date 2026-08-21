# Runtime smoke-test notes

- 2026-08-21: The local Expo web server at `http://localhost:8082/` served the Hydra IQ document title but the first two browser views rendered a blank white viewport with no interactive elements.
- The route-state change was TypeScript-checked and production-exported successfully, but live browser rendering requires console/log diagnosis before treating it as a completed visual smoke test.

The live app finished loading after initialization. In the same browser session, selecting Series 230 produced seven results headed GP-230-08 through GP-230-32. Returning to the dashboard and then selecting Series 131 produced nine results headed GP-131-05 through GP-131-25. This verifies that route-filter synchronization switches the displayed GP family between series instead of retaining the prior family.

# Assumptions and Trade-offs

## 1) Backend behavior assumptions
- Assumed the backend returns a `Horse` JSON object on PUT create/edit operations, but we made client-side safeguards when response body is empty.
- Assumed `id` should be a GUID for the backend, so client now uses `crypto.randomUUID()` when available.

## 2) UI and component split
- Created `AnimalTableEdit`, `AnimalAdd`, and `AnimalCompared` components to keep table rendering and forms separated.
- Kept lightweight state in `App.tsx` and passed callbacks to children.

## 3) Compare UI behavior
- Compare toggles by ID and stores up to two selected horse IDs. Selecting a third shifts the list to keep two.
- Marked selected compare buttons as filled (`contained`) and non-selected as outlined

## 4) Validation
- Reused the existing `animalSchema` for both edit and add forms with Formik.
- Kept validation errors displayed in helper text for each field.

## 5) Tooling trade-offs
- The project uses Vite with Airbnb ESLint. Some dependency versions required `npm install --legacy-peer-deps` to resolve peer conflicts quickly.
- This is a practical workaround for speed; a long-term fix would lock compatible versions and update ESLint configs to match Vite/React versions.
- Not enough time to fully resolve all peer dependency mismatch paths in this cycle.

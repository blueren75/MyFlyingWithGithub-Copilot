# My Aircraft React App

Built with Vite + React per pseudocode requirements.

## Features

- Pages: Home, My AC, AF AC, Harmon
- Navbar with active state highlighting (red) + logo (add `public/airplane.png`)
- Lightbox overlay when clicking any thumbnail (blurred background, return button top-right)
- Photo metadata centralized in `src/data/photoSets.js`
- Responsive layout (max width 800px, works down to 395px)
- CSS Modules per page & component

## Assets

Image paths are referenced from the `public/` folder by `src/data/photoSets.js` using the shape:

```js
export const photoSets = {
  home: [{ photo: "/Collegedale AP.jpg", displayName: "" }],
  myAC: [{ photo: "/myac/Some.jpg", displayName: "Nice Plane" }],
  milAC: [{ photo: "/milac/t-34.avif", displayName: "T-34 Mentor" }],
  harmon: [{ photo: "/harman/Build.jpg", displayName: "Build" }]
};
```

- `photo`: absolute path under `public/` (e.g., `/myac/Photo.jpg`).
- `displayName`: optional; falls back to the filename (without extension) if blank.

Ensure the files listed actually exist in `public/` to avoid 404s.

## Install & Run

```powershell
npm install
npm run dev
```

Open the shown local dev URL (typically <http://localhost:5173>).

## Build

```powershell
npm run build
npm run preview
```

## Update Photos

Edit `src/data/photoSets.js` and replace placeholder entries with actual file names. Display names auto-derive from file name.

## Lightbox Behavior

Clicking a thumbnail opens overlay; click Return button or background to close.

## Routing

Uses React Router (`react-router-dom`). Paths:

- `/` Home
- `/my-ac` My AC
- `/af-ac` AF AC
- `/harmon` Harmon build

## Next Improvements (Optional)

- Accessibility: focus trap in lightbox.
- Preload images & add skeleton loading.
- Add error boundary.

## program generated in 2:45 minutes

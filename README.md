# Lumpia Lane

A React-based food ordering website for Lumpia Lane — authentic Filipino food. Customers can browse the menu, configure their order (meat, size, quantity), add items to a cart, and schedule a pickup.

---

## Prerequisites

Before running this project, you need the following installed on your machine:

### 1. Node.js (v18 or higher)

Node.js is the JavaScript runtime required to run the development server and build tools.

**Check if you already have it:**
```bash
node --version
```
If you see a version number (e.g. `v20.16.0`), you're good. If not, install it:

- **Windows / macOS / Linux:** Download the installer from the official site:
  https://nodejs.org/en/download
  Choose the **LTS (Long Term Support)** version.

After installing, verify it worked:
```bash
node --version
npm --version
```
Both commands should print version numbers.

### 2. npm (comes with Node.js)

npm is the package manager used to install project dependencies. It is automatically installed alongside Node.js — no separate installation needed.

---

## Project Setup

### Step 1 — Navigate to the project folder

Open your terminal (Command Prompt, PowerShell, or any terminal app) and run:

```bash
cd "Documents/lumpia-lane"
```

> **Tip:** On Windows you can also type `cmd` in the File Explorer address bar while inside the `lumpia-lane` folder to open a terminal there directly.

### Step 2 — Install dependencies

```bash
npm install
```

This downloads all the required packages (React, Vite, React Router, etc.) into a `node_modules` folder. It only needs to be done once.

### Step 3 — Generate placeholder images

```bash
node scripts/generate-placeholders.js
```

This creates the menu item images (`chicken-egg-rolls.png`, `pork-egg-rolls.png`, etc.) inside `public/images/`. Run this once before starting the app for the first time.

> If you replace any of these files with real food photos later, just drop your `.png` files into `public/images/` using the same filenames.

### Step 4 — Start the development server

```bash
npm run dev
```

Vite will start a local development server and print something like:

```
VITE v5.4.x  ready in 400 ms

➜  Local:   http://localhost:5173/
```

Open your browser and go to **http://localhost:5173** to view the website.

To stop the server, press `Ctrl + C` in the terminal.

---

## All Steps at a Glance

```bash
cd "Documents/lumpia-lane"
npm install
node scripts/generate-placeholders.js
npm run dev
```

---

## Project Structure

```
lumpia-lane/
├── public/
│   └── images/          # Menu item images (generated or replaced with real photos)
├── scripts/
│   └── generate-placeholders.js   # Generates colored PNG placeholders
├── src/
│   ├── components/      # React components (Header, MenuCard, Cart, etc.)
│   ├── context/         # Cart state (CartContext)
│   ├── data/            # Menu data parsed from menu.csv
│   ├── App.jsx          # Root component and routes
│   └── main.jsx         # Entry point
├── menu.csv             # Menu items data source
├── index.html           # HTML entry point
├── package.json         # Project dependencies and scripts
└── vite.config.js       # Vite configuration
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server at http://localhost:5173 |
| `npm run build` | Build the app for production (output in `dist/`) |
| `npm run preview` | Preview the production build locally |
| `node scripts/generate-placeholders.js` | Regenerate placeholder images in `public/images/` |

---

## Adding Real Food Images

To replace the placeholder images with real photos:

1. Prepare your image files as `.png` (recommended size: at least 400×300px).
2. Name them to match the filenames in `menu.csv`:
   - `chicken-egg-rolls.png`
   - `pork-egg-rolls.png`
   - `beef-egg-rolls.png`
   - `vegetarian-egg-rolls.png`
3. Drop them into the `public/images/` folder, overwriting the placeholders.
4. Refresh the browser — the new images will appear immediately.

---

## Adding New Menu Items

1. Open `menu.csv` and add new rows following the existing format:
   ```
   "Food Name","Size","Meat","1","$price","image-filename.png"
   ```
2. Open `src/data/menuData.js` and add the corresponding rows to the `RAW` array.
3. Add the matching image file to `public/images/`.
4. Save and the menu card will appear automatically.

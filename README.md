# 🧪 Fenrir – Playwright E2E Tests

Playwright + TypeScript tests for the **At Last** dashboard (DEV environment).

---

## ⚙️ 1. Setup

Install dependencies and Playwright browsers:

```bash
npm install
npx playwright install
```

---

## ▶️ 2. Basic ways to run

### Headless (default)

```bash
npm test
# -> runs: playwright test
```

### Headed mode

```bash
npm run test:headed
# -> runs: playwright test --headed
```

### Playwright UI mode

```bash
npm run test:ui
# -> runs: playwright test --ui
```

---

## 🌍 3. Run in DEV with different browsers and devices

Your Playwright config selects:

- **Environment** with `NODE_ENV`
- **Device/Browser** with `DEVICE`

Pattern:

```bash
NODE_ENV=dev DEVICE=<browser-or-device> playwright test
```

These are already wrapped in convenient npm scripts for you.

---

### 🖥️ Desktop Browsers (DEV)

**Desktop Chrome**

```bash
npm run test:dev:desktop:chrome
# NODE_ENV=dev DEVICE=chrome playwright test
```

**Desktop Firefox**

```bash
npm run test:dev:desktop:firefox
# NODE_ENV=dev DEVICE=firefox playwright test
```

**Desktop Safari**

```bash
npm run test:dev:desktop:safari
# NODE_ENV=dev DEVICE=safari playwright test
```

Run any of the above in **headed** mode:

```bash
npm run test:dev:desktop:chrome -- --headed
```

---

### 📱 Mobile Emulation (DEV)

**Mobile Chrome (Pixel 5)**

```bash
npm run test:dev:mobile:chrome
# NODE_ENV=dev DEVICE=mobile-chrome playwright test
```

**Mobile Firefox (Pixel 5)**

```bash
npm run test:dev:mobile:firefox
# NODE_ENV=dev DEVICE=mobile-firefox playwright test
```

**Mobile Safari (iPhone)**

```bash
npm run test:dev:mobile:safari
# NODE_ENV=dev DEVICE=mobile-safari playwright test
```

Run any mobile test in **headed** mode:

```bash
npm run test:dev:mobile:chrome -- --headed
```

---

## 🧩 4. Run a Specific Test File

Append the path of a single test file after the command:

```bash
npm run test:dev:desktop:chrome -- e2e/tests/createReturn.spec.ts
```

Headed version:

```bash
npm run test:dev:desktop:chrome -- e2e/tests/createReturn.spec.ts --headed
```

---

## 📊 5. View Reports

After a run:

**Open HTML report**

```bash
npx playwright show-report
```

**Open trace viewer**

```bash
npx playwright show-trace
```

---

## 💡 6. Notes

- All commands assume `NODE_ENV=dev`.
- Your login session (`state.json`) is automatically created via **global setup**.
- Add `--headed` anytime to watch tests run live.
- If you add new devices in your Playwright config (e.g. `ipad`, `galaxy-s9`), just follow the same pattern:
  ```bash
  npm run test:dev:mobile:galaxy-s9
  ```

---

✅ That’s it — you can now run your tests across browsers and devices in both **headless** and **headed** modes...

# 07 — Component-Scoped Styling with CSS Modules

Notes and practice code on writing **separate, component-scoped CSS** in React using **CSS Modules (`*.module.css`)** so identical class names across different components never override each other.

---

## Why Regular CSS Clashes in React

When you import standard CSS files (like `import './Button.css'` and `import './Header.css'`), Vite/bundlers inject all rules into the **same global stylesheet**.  
If two components both define `.btn`, whichever stylesheet loads later overrides the earlier `.btn` rules across the entire app.

---

## The Solution: CSS Modules (`*.module.css`)

Renaming a stylesheet to **`<Component>.module.css`** turns it into a **CSS Module**:

- Every class name inside the file is **locally scoped** to the component that imports it.
- Behind the scenes, Vite automatically transforms class names into **unique hashed names** in the DOM (for example, `_btn_abc12_1` for `Button` and `_btn_xyz89_11` for `Header`).
- Because the generated class names are unique, multiple components can safely use clean, simple names like `.btn`, `.card`, or `.title` with **zero style collisions**.

---

## Project Structure

```text
07_CSS/
└── src/
    ├── components/
    │   ├── button/
    │   │   ├── Button.jsx
    │   │   └── Button.module.css   # Defines .btn (red button)
    │   └── header/
    │       ├── Header.jsx
    │       └── Header.module.css   # Defines .header and its own .btn
    ├── App.jsx
    ├── index.css                   # Global CSS reset (applies everywhere)
    └── main.jsx
```

---

## How It Works in This Folder

Both `Button` and `Header` define a `.btn` class with different styles, yet neither affects the other:

### 1. `Button` Component (`Button.module.css` & `Button.jsx`)

```css
/* Button.module.css */
.btn {
  background-color: red;
  width: fit-content;
  padding: 10px 20px;
  border-radius: 5px;
  margin: 5px;
}
```

```jsx
// Button.jsx
import styles from './Button.module.css'

const Button = () => {
  return <div className={styles.btn}>This is a button!!</div>
}
```

### 2. `Header` Component (`Header.module.css` & `Header.jsx`)

```css
/* Header.module.css */
.header {
  background-color: lightseagreen;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 20px;
  margin: 5px;
  border-radius: 5px;
}

.btn {
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
}
```

```jsx
// Header.jsx
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
      <h3>User: Rohan Manav</h3>
      <button className={styles.btn}>Login</button>
    </div>
  )
}
```

Result: `Button`'s `.btn` stays red with `10px 20px` padding, while `Header`'s `Login` `.btn` keeps its own clean styling without turning red.

---

## Key Takeaways

1. **Naming convention:** Always end component module stylesheets with `.module.css` (e.g., `Button.module.css`).
2. **Import as an object:** `import styles from './Button.module.css'` (any variable name works, `styles` is the standard convention).
3. **Apply via JSX expression:** Use `className={styles.btn}` instead of a plain string `className="btn"`.
4. **CamelCase vs hyphens:** Prefer `camelCase` class names (`.loginBtn` → `styles.loginBtn`); if a class has a hyphen (`.login-btn`), access it with bracket notation (`styles['login-btn']`).
5. **Global vs Local CSS:**
   - Use **`index.css`** for global resets, fonts, and page-level defaults (`*`, `html`, `body`).
   - Use **`*.module.css`** inside each component's folder for component-specific styles.

---

## Run Locally

```bash
npm install
npm run dev
```

# ClearSpace Calculator

A clean, responsive, dark-themed calculator built with plain HTML, CSS and JavaScript.

<!-- Add a screenshot of the app here -->
<!-- ![ClearSpace Calculator screenshot](screenshot.png) -->

## 🌐 Live Demo

https://github.com/sushilbharudkar/Cal-web.git

## ✨ Features

1. Basic arithmetic: addition, subtraction, multiplication and division.
2. Chained operations: calculations are solved step by step as you enter them.
3. Utility keys: AC (clear all), +/− (change sign), % (percentage) and DEL (delete last digit).
4. Expression history: the previous calculation is shown above the current value.
5. Error handling: clear messages for division by zero and out-of-range results.
6. Precision control: results are rounded to 12 significant digits, so 0.1 + 0.2 shows 0.3.
7. Input limit: up to 15 digits per number.
8. Full keyboard support: the calculator can be used without a mouse.
9. Responsive design: works on desktop, tablet and mobile screens.
10. Accessibility: ARIA labels on every key, screen reader friendly display and visible focus outlines.
11. Reduced motion support: animations are turned off for users who prefer less motion.

## ⌨️ Keyboard Shortcuts

| Key             | Action            |
| --------------- | ----------------- |
| 0 – 9           | Enter digit       |
| . or ,          | Decimal point     |
| + - * /         | Operators         |
| Enter or =      | Calculate result  |
| Backspace       | Delete last digit |
| Escape          | Clear all         |
| %               | Percentage        |

## 🛠️ Tech Stack

1. HTML5 for the page structure.
2. CSS3 for styling, using Grid, Flexbox, custom properties, media queries and animations.
3. JavaScript (ES6+) for the calculator logic, with no external libraries.
4. Google Fonts: DM Sans and Manrope.

## 📁 Project Structure

```
├── index.html   -> Page layout and calculator markup
├── style.css    -> Styling, theme colours and responsive rules
├── script.js    -> Calculator logic and keyboard/click handling
└── README.md    -> Project documentation
```

## 🚀 Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/repo-name.git
   cd repo-name
   ```

2. Open index.html in any web browser. No installation is needed.

3. (Optional) Run it on a local server:

   ```bash
   python -m http.server 8000
   ```

   Then open http://localhost:8000 in your browser.

## 📤 Deploying to GitHub Pages

1. Push the project to a GitHub repository.
2. Open the repository and go to Settings, then Pages.
3. Under Source, choose "Deploy from a branch".
4. Select the main branch and the root folder, then click Save.
5. After a minute or two, the site will be live at https://your-username.github.io/repo-name/

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## 👤 Author

GitHub: [@sushilbharudkar](https://github.com/susilbharudkar)

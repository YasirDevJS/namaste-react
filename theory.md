# Episode 01 - Inception: Theory

### 1. What is Emmet?
Emmet is a toolkit built into code editors (like VS Code) that speeds up HTML and CSS writing by expanding short abbreviations into full code snippets. For example, typing `html:5` and pressing Tab generates a complete HTML5 boilerplate.

### 2. Difference between a Library and Framework?
A **library** (e.g., React) is a collection of reusable code that *you* call whenever you need it, keeping you in control of the application flow. A **framework** (e.g., Angular, Next.js, Nuxt.js) provides a complete structure and dictates the architecture.

### 3. What is CDN? Why do we use it?
A CDN (Content Delivery Network) is a globally distributed network of servers that delivers static files from the server geographically closest to the user. We use it to reduce latency, improve page load speed, and reduce load on the origin server.

### 4. Why is React known as React?
React is named "React" because it is built to *react* quickly and efficiently to changes in application state or data. Whenever data changes, React automatically re-renders and updates only the necessary parts of the UI.

### 5. What is `crossorigin` in `<script>` tag?
The `crossorigin` attribute enables CORS (Cross-Origin Resource Sharing) when fetching scripts from external domains like CDNs. It also allows browsers to report full, detailed error messages from third-party scripts instead of masking them as a generic `"Script error."`.

### 6. What is difference between React and ReactDOM?
**React** is the core, platform-agnostic library used to create elements, components, and manage state. **ReactDOM** is the package that acts as the glue between React and the browser, rendering React components into the actual web DOM.

### 7. What is difference between `react.development.js` and `react.production.js` files via CDN?
`react.development.js` is unminified and includes helpful warnings, debugging tools, and detailed error messages for development. `react.production.js` is minified, stripped of development warnings, and optimized for smaller file size and faster performance in production.

### 8. What is `async` and `defer`?
Both are `<script>` attributes that download JavaScript files asynchronously without blocking HTML parsing. `async` executes the script immediately after downloading (pausing HTML parsing, in no guaranteed order), whereas `defer` waits until HTML parsing finishes and executes scripts in their document order.

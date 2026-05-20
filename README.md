# SAVE COFFEE — Final Project

## Topic

SAVE COFFEE is a responsive multi-page website for a cozy coffee shop. The project is based on the Endterm version and extends it with a dynamic menu table and full CRUD operations using JavaScript and jQuery.

## Implemented Features

### Website structure (from Endterm)

- Responsive pages: Home, About, Menu, Gallery, Contact
- HTML, CSS, and responsive layout for mobile and tablet
- Contact form with real-time validation (name, email, message, password, confirmation)
- Success popup on contact form submit
- Gallery category filter with jQuery `.filter()`, `.fadeIn()`, and `.fadeOut()`
- Menu offer details popup on promotional cards

### Final project additions

- **Dynamic menu table (Read)** — all menu items are loaded and rendered in the table with JavaScript
- **Create** — add new items through a modal form with validation
- **Update** — edit existing items in the same modal
- **Delete** — remove items with a confirmation dialog
- **Search** — filter table rows by category, name, size, or price
- **Sorting** — sort by name, category, or price (ascending/descending) via dropdown or table headers
- **jQuery animations** — `.slideDown()` for new rows, `.fadeOut()` for deletions, `.show()`, `.hide()`, and `.animate()` for modals
- **localStorage** — menu data persists after page reload

## How To Use

1. Open `index.html` in a browser or use the published link below.
2. Go to **Menu** to manage the price list.
3. Use **Search** to filter items.
4. Use **Sort by** or click a column header to change order.
5. Click **Add item** to open the form, fill in the fields, and save.
6. Click **Edit** on a row to update an item.
7. Click **Delete** on a row, confirm in the popup, and the row will be removed with animation.
8. Open **Contact** to test form validation and the success popup.
9. Open **Gallery** to filter photos by category.

## Files

- `index.html`, `about.html`, `menu.html`, `gallery.html`, `contact.html`
- `css/style.css`
- `js/script.js`

## Online Demo

Publish the project folder on GitHub Pages or Netlify and paste your live link here:

**Live site:** `https://github.com/vetaplay2007`

### GitHub Pages (quick steps)

1. Create a GitHub repository and upload all project files.
2. Go to **Settings → Pages**.
3. Set **Source** to `main` branch and `/ (root)` folder.
4. Save and wait for the URL shown on the Pages settings screen.
5. Replace the link above in this README with your real URL before submission.

## Author

Individual final project — SAVE COFFEE coffee shop website.

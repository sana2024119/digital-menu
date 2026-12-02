# BLOOM Digital Menu

## 1. App Component

**Purpose:** Main component that connects all application components.

**Props:** None.

**State:**

- activeCategory: Selected menu category.
- searchTerm: Search input value.
- cartItems: Products in shopping cart.
- showCart: Controls cart visibility.
- darkMode: Controls website theme.

**Usage:** Renders all other components.

## 2. Navbar Component

**Purpose:** Displays the logo, cart button and theme button.

**Props:**

- cartCount
- onCartClick
- darkMode
- onToggleTheme

**State:** None.

**Usage:** Used at the top of App.

## 3. CategoryFilter Component

**Purpose:** Displays menu categories and filters products.

**Props:**

- categories
- activeCategory
- onCategoryChange

**State:** None.

**Usage:** Used in App to select product categories.

## 4. MenuCard Component

**Purpose:** Displays one menu product.

**Props:**

- item
- onAddToCart

**State:** None.

**Usage:** Used inside map() to display all products.

## 5. Cart Component

**Purpose:** Displays products added to the shopping cart.

**Props:**

- cartItems
- onClose
- onRemove
- onUpdateQuantity

**State:** None.

**Usage:** Displayed when the user opens the cart.

## React Concepts

### useState

Manages categories, search, cart and theme.

### useEffect

Saves cart data in localStorage when cartItems changes.

### Props

Passes data and functions between components.

### map()

Displays products and categories dynamically.

### filter()

Filters products by category and search.

### JSON

Stores menu products separately from React components.

### localStorage

Preserves cart data after refreshing the website.

### Bootstrap

Provides responsive layout and grid system.

#  Charly’s Bakery Website

##  Overview
This is a multi‑page website for **Charly’s Bakery**, showcasing products, order forms, contact details, and the bakery’s history.  
It uses **HTML5**, **CSS3**, and **JavaScript** to deliver a responsive, interactive, and secure user experience.  

Supporting files include:
- **robots.txt** → SEO crawler rules (allow public pages, block `/admin/` and `/private/`).
- **.htaccess** → Performance optimisation (caching images, CSS, JS for 1 month).

---

##  JavaScript Features

### 1. [Form Validation](ca://s?q=Explain_form_validation_in_JavaScript)
- Implemented on **Order Form** and **Contact Form**.
- Sanitises inputs by removing HTML tags and dangerous characters.
- Validation checks:
  - Name length ≥ 3 characters
  - Valid email format (`@` required)
  - Message length ≥ 10 characters
- Prevents invalid submissions, ensuring **data integrity**.

### 2. [AJAX Submission](ca://s?q=Explain_AJAX_form_submission)
- Order form uses `fetch()` to send data asynchronously to `submitForm.php`.
- Provides real‑time feedback without reloading the page.
- Demonstrates **modern asynchronous programming**.

### 3. [Accordion Logic](ca://s?q=Explain_accordion_logic_in_JavaScript)
- Collapsible sections implemented with `.accordion` buttons.
- Toggles visibility of content panels.
- Improves **content organisation** and user navigation.

### 4. [Leaflet Map Integration](ca://s?q=Explain_Leaflet_map_integration)
- Interactive map centred on Cape Town.
- Marker added for Charly’s Bakery with popup info.
- Enhances **location awareness** beyond static embeds.

### 5. [Animations & Transitions](ca://s?q=Explain_hover_animations_in_JavaScript)
- Product images scale up slightly on hover.
- Smooth transitions improve **visual appeal** and engagement.

### 6. [Advanced DOM Manipulation](ca://s?q=Explain_DOM_manipulation_in_JavaScript)
- Dynamically creates new product cards (e.g., “New Vegan Cake”).
- Demonstrates ability to **modify page content programmatically**.

### 7. [Lightbox Gallery](ca://s?q=Explain_lightbox_gallery_in_JavaScript)
- Clicking product images opens a larger view in a lightbox.
- Users can close the lightbox by clicking outside the image.
- Adds **modern gallery functionality**.

### 8. [Search Functionality](ca://s?q=Explain_search_filter_in_JavaScript)
- Live search filters product cards based on user input.
- Improves **usability** and **navigation**.

---

##  Supporting Files
- **robots.txt** → Allows crawlers, blocks `/admin/` and `/private/`.
- **.htaccess** → Enables caching for images, CSS, and JS (1 month).






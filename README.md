# Web Elements Demonstration Project

A comprehensive HTML/CSS/JavaScript project demonstrating the use of tables, lists, image maps, and forms in web development.

## Project Contents

### Files Included:
- `index.html` - Main HTML file with all web elements
- `styles.css` - CSS styling for all elements
- `script.js` - JavaScript for interactivity and validation
- `README.md` - This documentation file

---

## Features Demonstrated

### 1. **HTML Tables**

#### Table Types Included:
- **Data Table with Header/Footer**: Student grade report table with thead, tbody, and tfoot elements
- **Product Pricing Table**: Table with caption showing electronics pricing

#### Table Features:
- Proper semantic HTML structure (thead, tbody, tfoot)
- Responsive design
- Hover effects on rows
- Sorting functionality (click column headers)
- Professional styling

**Code Example:**
```html
<table class="data-table">
    <thead>
        <tr>
            <th>Column 1</th>
            <th>Column 2</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Data 1</td>
            <td>Data 2</td>
        </tr>
    </tbody>
</table>
```

---

### 2. **HTML Lists**

#### List Types Included:

**a) Unordered Lists (Bulleted)**
- Basic list with disc bullets
- Example: Fruits list

**b) Ordered Lists (Numbered)**
- Sequential numbered list
- Example: Steps to make tea

**c) Description Lists (Definition Lists)**
- Used for terms and definitions
- Example: Computer terminology glossary
- HTML: `<dl>`, `<dt>`, `<dd>` elements

**d) Nested Lists**
- Lists within lists
- Example: Website navigation structure
- Shows hierarchy of information

**Code Example:**
```html
<!-- Unordered List -->
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>

<!-- Ordered List -->
<ol>
    <li>First step</li>
    <li>Second step</li>
</ol>

<!-- Description List -->
<dl>
    <dt>Term</dt>
    <dd>Definition of the term</dd>
</dl>

<!-- Nested List -->
<ul>
    <li>Parent Item
        <ul>
            <li>Child Item</li>
        </ul>
    </li>
</ul>
```

---

### 3. **Image Maps**

#### Features:
- Interactive regions on images
- Multiple area shapes supported (circle, rectangle)
- Hover and click handlers
- Title and alt text for accessibility

#### Image Map Examples:
1. **Solar System Map**: Clickable planets using circle regions
2. **Keyboard Map**: Keyboard sections using rectangle regions

**Code Example:**
```html
<img src="image.png" usemap="#mapname" alt="Description">

<map name="mapname">
    <!-- Circle area -->
    <area shape="circle" coords="x,y,radius" href="link.html" alt="Description">
    
    <!-- Rectangle area -->
    <area shape="rect" coords="x1,y1,x2,y2" href="link.html" alt="Description">
    
    <!-- Polygon area -->
    <area shape="poly" coords="x1,y1,x2,y2,x3,y3" href="link.html" alt="Description">
</map>
```

---

### 4. **HTML Forms**

#### Form Types Included:

**a) Registration Form**
- Comprehensive user registration form
- Multiple input types
- Fieldsets for organization
- Validation

**b) Contact Form**
- Simple contact form
- File upload capability
- Priority selection
- Message input

**c) Search Form**
- Quick search input
- Minimalist design

#### Form Elements Demonstrated:

1. **Text Inputs**
   - Text fields (first name, last name, username)
   - Email input with validation
   - Phone number input
   - Password fields with confirmation

2. **Select Dropdowns**
   - Country selection
   - Priority level selection
   - With default/placeholder options

3. **Radio Buttons**
   - Gender selection (exclusive choice)
   - Single selection from multiple options

4. **Checkboxes**
   - Multiple selections allowed
   - Interests selection
   - Terms and conditions agreement

5. **Text Areas**
   - Multi-line text input
   - Biography field
   - Message field
   - Configurable rows and columns

6. **Date Input**
   - Date picker for date of birth
   - HTML5 date input

7. **File Upload**
   - File attachment field
   - Input type="file"

8. **Form Controls**
   - Submit button
   - Reset button
   - Search button

#### Form Structure:
```html
<form action="/submit" method="POST">
    <fieldset>
        <legend>Form Section Title</legend>
        
        <div class="form-group">
            <label for="inputid">Label:</label>
            <input type="text" id="inputid" name="fieldname" required>
        </div>
    </fieldset>
    
    <button type="submit">Submit</button>
    <button type="reset">Reset</button>
</form>
```

---

## Form Validation Features

### JavaScript Validation Includes:

1. **Email Validation**
   - Real-time format checking
   - Visual feedback (border color change)

2. **Password Validation**
   - Minimum length requirement (8 characters)
   - Password match verification
   - Confirmation field

3. **Username Validation**
   - Minimum length (4 characters)

4. **Phone Number Formatting**
   - Removes invalid characters
   - Allows digits and hyphens only

5. **Message Length Validation**
   - Minimum character requirement

6. **Required Field Checking**
   - Validates all required fields before submission

7. **Character Counter**
   - Tracks textarea input length in console

8. **Table Sorting**
   - Click column headers to sort
   - Numeric and string sorting
   - Ascending/descending toggle

---

## Styling Features

### CSS Includes:

1. **Color Scheme**
   - Primary: #667eea (Blue-Purple)
   - Secondary: #764ba2 (Deep Purple)
   - Neutral: Grays and whites

2. **Responsive Design**
   - Mobile-first approach
   - Tablet breakpoint (768px)
   - Mobile breakpoint (480px)
   - Flexible layouts

3. **Interactive Elements**
   - Hover effects
   - Focus states
   - Transitions
   - Box shadows

4. **Typography**
   - Professional font stack
   - Proper heading hierarchy
   - Readable line heights

5. **Accessibility**
   - Proper contrast ratios
   - Clear focus indicators
   - Semantic HTML structure

---

## JavaScript Features

### Interactivity Includes:

1. **Form Validation**
   - Client-side validation
   - Custom error messages
   - Form submission prevention

2. **Smooth Scrolling**
   - Navigation links scroll smoothly
   - Improved user experience

3. **Image Map Interaction**
   - Hover effects on hotspots
   - Click tracking
   - Console logging

4. **Table Sorting**
   - Click headers to sort columns
   - Numeric and alphabetic sorting
   - Ascending/descending toggle

5. **Real-time Field Validation**
   - Email format checking
   - Phone number formatting
   - Character counting

6. **Event Listeners**
   - Form submission
   - Field blur/focus
   - Change events
   - Click handlers

---

## How to Use

### Opening the Project:
1. Save all files (`index.html`, `styles.css`, `script.js`) in the same directory
2. Open `index.html` in a web browser
3. Navigate through sections using the top menu

### Testing Forms:
1. Fill out the registration form to test validation
2. Try entering invalid data (mismatched passwords, invalid email)
3. Submit the contact form
4. Try the search functionality

### Testing Tables:
- Click on table column headers to sort
- Hover over rows to see highlighting
- View responsive behavior on smaller screens

### Testing Image Maps:
- Hover over the image map regions
- Click on different planets or keyboard sections
- Check console for logged interactions

---

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- HTML5 support required
- CSS3 features used (Flexbox, Grid)
- JavaScript ES6+ features used

---

## Future Enhancements

Possible improvements:
- Backend server integration for form submission
- Database storage for form data
- User authentication system
- Advanced form validation (custom patterns)
- Image map tooltip system
- Dynamic table generation
- Export table data to CSV
- Print stylesheet

---

## Learning Outcomes

This project demonstrates:
- Semantic HTML5 structure
- Form design and validation best practices
- CSS styling and responsive design
- JavaScript DOM manipulation
- Event handling and user interaction
- Accessibility considerations
- User experience design

---

## Notes

- Image map coordinates are placeholder values
- Forms do not actually submit (prevent default is set)
- Console logs show validation and interaction details
- All styling is self-contained in the CSS file
- JavaScript is modular and well-commented

---

## License

This is a demonstration project for educational purposes.


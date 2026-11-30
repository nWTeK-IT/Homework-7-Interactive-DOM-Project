# The Codenote
## Homework 7 — Interactive DOM Project

**Status:** Homework 7 interactive features implemented and manually tested, including bonus list removal.

**Developer:** Jason Marsden  
**Project:** The Codenote — Personal Portfolio Website  
**Course:** Web Development  
**Last updated:** November 29, 2026  
**Technologies:** HTML5, CSS3, JavaScript, DOM, Fetch API, Git, GitHub, GitHub Pages

---

## Project Overview

The Codenote is a personal portfolio website created to
showcase my journey as an Information Technology student
at Campus.edu.

The website features a Death Note-inspired design,
combining custom typography, dark colors, animations,
and responsive layouts.

Milestone 2 established the visual styling and responsive layouts across desktop, tablet, and mobile devices. Homework 4 introduced accessibility improvements. Milestone 3 builds on both with intentional visual design, WCAG AA contrast verification, and an accessible contact form. Milestone 4 adds interactive navigation, JavaScript form validation, and live GitHub profile data. Homework 7 adds an interactive book entrance and dynamic notebook.

---

## Project Objectives

The original Milestone 2 objectives were to:

- Implement an external CSS stylesheet.
- Establish a consistent visual design.
- Apply custom fonts and typography.
- Improve spacing and page organization.
- Use CSS Grid and Flexbox for layout management.
- Implement responsive design using media queries.
- Ensure compatibility with mobile, tablet, and desktop screens.
- Test the website using browser Developer Tools.
- Publish and maintain the website through GitHub Pages.

---

## Website Structure

The website consists of four HTML pages:

### Home — index.html

The homepage introduces The Codenote and includes:

- Website logo and branding.
- Navigation menu.
- Welcome message.
- Animated Kira GIF.
- Introduction to my IT education and career goals.
- Interactive book entrance and notebook with real-time input styling and entry creation/removal.
- Footer containing copyright information and a LinkedIn link.

### About — about.html

The About page provides information about my background,
education, and interests in Information Technology.

### Projects — projects.html

The Projects page is dedicated to showcasing my
development projects and technical accomplishments. It also displays live public GitHub profile statistics.

### Contact Me — contact.html

The Contact Me page includes a labeled contact form with required name, email, and message fields and JavaScript-powered error messages.

---

## Homework 7 Development Log — November 29, 2026

### 1. Button Changes Content
Created a full-screen Codenote book entrance. A click listener on the opening button hides the cover, reveals the homepage, and scrolls to the top using `window.scrollTo(0, 0)`.

### 2. Real-Time Input Styling
Added a labeled notebook input. An `input` event listener changes its border to green when non-empty text is entered and gray when cleared.

### 3. Dynamic List and Bonus Removal
The Add Entry button uses `document.createElement()`, `textContent`, and `appendChild()` to insert notebook entries without reloading. Empty entries are rejected and the input is cleared after adding an entry. Each entry receives a Remove button with a click listener that calls `.remove()`.

### 4. Code Quality
JavaScript remains in the external `style.js` file, with descriptive variables, comments, event listeners instead of inline onclick handlers, and conditional checks for notebook elements.

### Challenges and Solutions
Missing HTML closing tags initially caused the homepage to appear inside the book container. Correcting the nesting restored the layout. CSS adjustments enlarged the cover and refined its typography, binding, and hover effects.

### Manual Testing

| Test | Result |
| --- | --- |
| Book opens and reveals homepage | Passed |
| Input border changes while typing | Passed |
| Add notebook entries | Passed |
| Remove notebook entries | Passed |
| Button hover styling | Passed |
| Browser console inspection | No application errors reported |

Testing was performed in Live Server. Edge reported a third-party tracking prevention warning, but the interactive features continued to work. Published-site verification remains pending.

### Homework 7 Checklist
- [x] Button visibly changes content using a click event listener.
- [x] Real-time CSS styling changes on input.
- [x] Dynamic list using createElement and appendChild.
- [x] Bonus: remove list entries.
- [x] Separate JavaScript file and no inline onclick handlers added.
- [x] Manual functionality testing and documentation.

### Future Improvements
Refine the book cover appearance, implement a realistic opening animation, explore page-turn transitions, and continue studying JavaScript and DOM manipulation. Notebook entries currently exist only in the page DOM and are not saved permanently.

**Live website:** [The Codenote — Homework 7](https://nwtek-it.github.io/Homework-7-Interactive-DOM-Project/)

---

## Milestone 4 Development Log — November 29, 2026

### 1. DOM Interaction — Hamburger Navigation

- Added a hamburger button to all four pages, with a descriptive accessible label.
- Used `document.querySelector()` to select the button and navigation.
- Used `addEventListener("click", ...)` and `classList.toggle("active")` to open and close the navigation without reloading the page.
- Positioned the navigation as a floating menu to the left of the button, with a 15px gap, so opening it does not expand the header.
- Preserved the existing black-and-white design, gray borders, and red hover accents.

### 2. JavaScript Contact Form Validation

- Added custom validation for the required Name, Email, and Message fields.
- Used `event.preventDefault()` to prevent default submission during this front-end demonstration.
- Used `textContent` to display errors directly in the DOM rather than browser alerts.
- Added separate error areas with `aria-live="polite"` so assistive technology can announce updates.
- Used an `input` event listener to clear each error when the field is corrected.
- Checked email validity using the browser's validity API.

The form demonstrates client-side validation; it does not currently deliver messages to a backend or email service.

### 3. Optional Bonus — GitHub API

The Projects page retrieves live public profile information from the GitHub API using `fetch()`. It displays my GitHub username and public repository count, alongside a link to my profile.

The request checks the HTTP response, converts the response to JSON, and updates the DOM. A `catch()` handler displays a fallback message if the information cannot be loaded. The status area uses `aria-live="polite"`.

### Milestone 4 Testing

| Test | Result |
| --- | --- |
| Hamburger menu opens and closes without reloading | Passed in manual testing |
| Navigation works with Tab and keyboard activation | Passed in manual testing |
| Desktop, tablet, and mobile navigation | Functionality confirmed in manual testing |
| Empty required fields display error messages | Passed in manual testing |
| Corrected fields clear errors | Passed in manual testing |
| GitHub profile data displays on Projects page | Passed in manual testing |
| API failure handling | Implemented |

### Future Portfolio Improvements

- Center the mobile hamburger beneath the branding and refine its dropdown placement.
- Style the GitHub profile card and improve project descriptions and links.
- Further refine accessibility, including associating errors with fields and exposing the menu's expanded state.
- Organize and refactor HTML, CSS, and JavaScript as the portfolio grows.
- Connect the contact form to a real message-delivery service.

### Milestone 4 Checklist

- [x] Implement DOM interaction using querySelector and addEventListener.
- [x] Implement JavaScript contact form validation and dynamic error clearing.
- [x] Implement optional public API fetch with error handling.
- [x] Test keyboard navigation and responsive functionality.
- [x] Document the milestone in this README.
- [ ] Submit the updated GitHub Pages URL.

**Live portfolio:** [The Codenote — Milestone 4](https://nwtek-it.github.io/Project-Milestone-4-JavaScript-Added/)

---

## Milestone 3 Development Log — November 15, 2026

### Accessibility fixes carried forward from Homework 4

- **Heading hierarchy:** Corrected heading levels to make page structure easier to follow with assistive technologies.
- **Image alt text:** Updated the character description to identify Light Yagami from Death Note rather than relying on the ambiguous name Kira.
- **Redundant navigation links:** Removed unnecessary links where the logo already served as Home and where a navigation link repeated the current page.

All four updated pages were checked with WAVE, and the final checks were reported as passing.

### Visual Design — Gestalt Principles

**Proximity:** I grouped related elements, such as the logo, page heading, and navigation links, within a shared header. Spacing and borders also group the welcome content and separate it from the rest of the homepage.

**Similarity:** I maintained consistent fonts, navigation styling, borders, and colors across the Home, About, Projects, and Contact Me pages. Repeating these styles makes the website feel unified and helps users recognize familiar elements.

### Consistent Color Palette

The site uses black (`#000000`) backgrounds, white (`#ffffff`) text, and gray (`#555555`) borders, with dark red (`#9b1c31`) decorative underlines on navigation and footer hover states.

**WCAG AA contrast improvement:** Replaced dark-red hover text with white hover text while retaining the red accent as an underline. White text on black meets the WCAG AA normal-text contrast threshold. Final WAVE checks were reported as passing on all four pages.

### Accessible Contact Form — Completed

Added a dedicated `contact.html` page with explicitly associated labels for Name, Email, and Message, plus a `fieldset` and `legend` grouping the contact information. HTML5 `required` fields and `type="email"` provide native browser validation and accessible validation prompts. The required-field and invalid-email prompts were tested in Live Server. The form is a front-end demonstration and is not connected to a message-delivery service.

### Final Milestone 3 Checklist

- [x] Document two Gestalt principles in the README.
- [x] Document the existing color palette.
- [x] Add and test the accessible Contact Me page and form.
- [x] Correct the identified hover-text contrast issue.
- [x] Run WAVE on all four updated pages; final checks reported as passing.
- [x] Record the completed fixes and final testing results here.
- [ ] Submit this repository URL to the course assignment.

---

## Milestone 2 Development Log — November 1, 2026

### 1. Responsive Header Improvements

Modified the website's header styling to improve
its appearance on smaller screens.

Changes included:

- Adjusting header padding.
- Improving CSS Grid positioning.
- Correcting mobile layout alignment.
- Preventing content from extending beyond the screen.
- Improving the placement of the website logo.

### 2. Mobile Layout Adjustments

Implemented and refined a mobile media query targeting
screens 600 pixels wide or smaller.

The mobile layout adjusts the header, navigation,
logo positioning, and other page elements to fit
smaller displays.

Example:

    @media (max-width: 600px) {
        /* Mobile-specific styling */
    }

### 3. Responsive GIF Improvements

Identified an issue where the animated Kira GIF
was wider than the mobile screen.

This caused horizontal scrolling and affected
the appearance of other page elements.

Corrected the issue using responsive CSS:

    .Kira-gif {
        width: 100%;
        max-width: 100%;
        height: auto;
    }

These properties allow the GIF to scale according
to its available space while maintaining its
original proportions.

### 4. Mobile Logo Alignment

Adjusted the Codenote logo to appear centered
above the website title on mobile screens.

Used the following CSS property:

    justify-self: center;

This improved the visual alignment of the
mobile header.

### 5. Tablet Media Query

Added a second media query targeting screen
widths between 601 and 900 pixels.

    @media (min-width: 601px) and (max-width: 900px) {
        .site-header {
            padding: 16px 24px;
        }
    }

This provides tablet-specific header spacing
without requiring a complete redesign.

### 6. Browser Cache Troubleshooting

Encountered an issue where the published website
displayed an outdated logo position on a mobile device.

The local Live Server preview displayed the
correct positioning.

After testing the website using a mobile browser's
incognito mode, the correct layout appeared.

This helped identify browser caching as the
cause of the inconsistent appearance.

### 7. Live Server Installation

Installed the Live Server extension in
Visual Studio Code.

Live Server provides a local development
environment that automatically refreshes
the webpage when changes are saved.

This improved the development workflow by
reducing the need to repeatedly commit changes
and wait for GitHub Pages deployment.

### 8. Responsive Design Testing

Tested the website using Chrome Developer Tools
and responsive device emulation.

The following screen widths were tested:

| Device | Screen Width | Result |
|--------|--------------|--------|
| Mobile | 320px | Passed |
| Tablet | 768px | Passed |
| Desktop | 1200px | Passed |

All three screen widths displayed correctly
during testing.

The tablet layout was tested again after
adding the second media query.

No additional layout problems were reported.

---

## Responsive Design Implementation

The website uses three responsive screen ranges.

### Desktop — 901px and Above

The desktop layout uses the default CSS styling.

No separate desktop media query is required
because the original CSS rules apply automatically.

### Tablet — 601px to 900px

A tablet-specific media query adjusts header
padding while retaining the existing layout.

### Mobile — 600px and Below

The mobile media query adjusts the website
layout for smaller screens.

These changes include responsive images,
header adjustments, and logo alignment.

---

## Tools and Technologies

### HTML5

Used to structure the website's content,
navigation, sections, and footer.

### CSS3

Used for visual styling, typography,
spacing, responsive images, and layout.

### JavaScript, DOM and Fetch API

Used for interactive navigation, client-side contact form validation, and retrieving live GitHub profile data.

### CSS Grid and Flexbox

Used to organize page elements and manage
responsive layouts.

### Media Queries

Used to apply different styling rules
depending on browser width.

### Visual Studio Code

Used as the primary development environment.

### Live Server

Used to preview changes locally and
automatically refresh the website.

### Chrome Developer Tools

Used to inspect elements, troubleshoot CSS,
and test responsive screen sizes.

### Git and GitHub

Used for version control and maintaining
the project's source code.

### GitHub Pages

Used to publish the website online.

---

## Challenges and Solutions

### Challenge: Mobile Content Overflow

**Problem:**
Some website elements extended beyond the
mobile screen, creating horizontal scrolling.

**Solution:**
Adjusted responsive CSS properties and
corrected the oversized animated GIF.

### Challenge: Logo Alignment

**Problem:**
The website logo appeared incorrectly positioned
on mobile devices.

**Solution:**
Adjusted the logo's CSS alignment and verified
its appearance using responsive testing.

### Challenge: Inconsistent Published Appearance

**Problem:**
The local website displayed correctly while
the mobile browser showed outdated styling.

**Solution:**
Tested the published website in incognito mode
and identified browser caching as the issue.

### Challenge: Slow Development Workflow

**Problem:**
Repeatedly waiting for GitHub Pages deployment
made testing small CSS changes time-consuming.

**Solution:**
Installed Live Server to preview changes
immediately after saving files.

---

## Testing Results

Responsive testing confirmed that the website
displayed correctly at the three required
screen widths.

- Mobile: 320 pixels
- Tablet: 768 pixels
- Desktop: 1200 pixels

The website uses two CSS media queries
alongside its default desktop styling.

---

## Conclusion

Project Milestone 2 focused on transforming
The Codenote into a styled and responsive
personal portfolio website.

Throughout development, I improved my
understanding of CSS, media queries,
responsive images, browser Developer Tools,
and GitHub Pages deployment.

I also learned how browser caching can
affect the appearance of published websites
and how Live Server can improve the
development and testing process.

The website has been tested successfully
at mobile, tablet, and desktop screen widths.

These improvements establish a foundation
for future development of The Codenote.

---

**Developed by Jason Marsden**  
**Last updated November 29, 2026**
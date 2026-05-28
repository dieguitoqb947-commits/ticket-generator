# Frontend Mentor - Conference Ticket Generator

This project is my solution to the [Frontend Mentor Conference Ticket Generator challenge](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w).

It is a responsive ticket generator that lets the user:

- fill out a form with their name, email, GitHub username, and avatar
- see validation messages for empty fields, invalid email, and invalid avatar uploads
- submit the form with keyboard-only interaction
- generate and display a personalized conference ticket
- switch from the form view to the ticket view after a successful submit

## Overview

### The challenge

The challenge was to build a ticket generator that feels polished, accessible, and responsive. The interface had to:

- validate required fields
- validate email format
- validate avatar uploads by file type and file size
- show the generated ticket only after a successful submission
- work well on both mobile and desktop
- preserve hover and focus states for interactive elements

### Result

The final implementation includes:

- a structured HTML layout using semantic sections
- custom CSS for the form, ticket, error states, and responsive layout
- JavaScript modules split into UI logic and validation logic
- native browser validation with `setCustomValidity()` and `reportValidity()`
- avatar file validation with type and size checks
- ticket rendering with dynamic data from the form
- a generated ticket serial number

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- CSS Grid
- Responsive design
- Vanilla JavaScript
- ES modules
- Native browser form validation

### What I learned

This project helped me practice a few important front-end concepts:

- How to separate responsibilities between files, keeping UI logic and validation logic in different modules.
- How to use `checkValidity()` and `validity.valid` to rely on the browser’s built-in form validation.
- How to use `setCustomValidity()` to define custom error messages for inputs.
- How to use `reportValidity()` to display validation feedback without building a custom error system from scratch.
- How to validate file uploads using `input.files[0]`, `file.type`, and `file.size`.
- How to use `URL.createObjectURL()` to preview a user-uploaded image.
- How to use `data-*` attributes as clean targets for dynamic content.
- How to update the DOM after validation succeeds and switch between views with CSS classes.

### Continued development

Things I want to keep improving from this project:

- building more custom-accessible validation states
- improving user feedback for upload errors
- reducing repeated DOM updates by extracting smaller helper functions
- adding stronger visual states for invalid inputs and helper text
- refining the avatar preview flow so it appears earlier in the interaction

### Useful resources

- [MDN - Constraint validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [MDN - HTMLInputElement: files](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/files)
- [MDN - URL.createObjectURL()](https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static)
- [Frontend Mentor challenge page](https://www.frontendmentor.io/challenges/conference-ticket-generator-oq5gFIU12w)

### AI Collaboration

I used AI as a coding partner to:

- organize the project structure
- review selectors and form flow
- debug validation logic
- refine the separation between `index.js` and `validate.js`
- improve the wording of validation messages
- clean up the README and project notes

What worked well:

- fast feedback while building the validation flow
- step-by-step guidance instead of writing everything at once
- help spotting logical issues like return values, `validity` usage, and file validation checks

What did not work as well:

- trying to validate the avatar twice in different functions
- relying too much on a single function before the structure was clear

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

Thanks to Frontend Mentor for the challenge design and to the support tools that helped me structure the project and refine the validation flow.

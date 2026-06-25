# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

![Design preview for the Space tourism website coding challenge](./preview.jpg)

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- View each section and toggle between tabs to see new information

### Links

- Solution URL: [https://github.com/AskTiba/space-tourism](https://github.com/AskTiba/space-tourism)
- Live Site URL: [https://space-tourism-roan-iota.vercel.app/](https://space-tourism-roan-iota.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties for design tokens
- Flexbox and CSS Grid for layouts
- Mobile-first workflow with content-based breakpoints
- Vanilla JavaScript for data-driven tab switching
- Lucide icons for favicon

### What I learned

This project reinforced the importance of consolidating repetitive HTML patterns into data-driven, script-enhanced pages. Instead of building 12 separate HTML files (one per destination, crew member, and technology), I structured the site as 4 pages and used JavaScript to fetch content from the provided `data.json` file, swapping content on tab interaction. This approach keeps the markup DRY, reduces page load overhead, and makes the tab switching feel instant.

The responsive backgrounds required careful use of the `picture` element and CSS media queries to serve appropriately sized images per viewport. The technology section in particular needed landscape images on mobile and portrait on desktop, which I handled with responsive `<source>` elements inside `<picture>`.

### Continued development

I plan to deepen my understanding of accessibility patterns for tabbed interfaces, particularly focus management and ARIA live regions. I'd also like to explore CSS container queries as a more granular alternative to viewport-based breakpoints for reusable components.

### Useful resources

- [Kevin Powell's Scrimba course](https://scrimba.com/learn/spacetravel) - This free course walks through the project and was a helpful reference for layout decisions.
- [Every Layout](https://every-layout.dev/) - Helped me think about compositional layout patterns rather than context-specific positioning.
- [web.dev Learn Responsive Design](https://web.dev/learn/design/) - A thorough guide on modern responsive design techniques.

### AI Collaboration

I used DeepSeek V4 Flash via the opencode CLI tool as my AI development partner. The project ships with an AGENTS.md file that defines how the AI should behave, and the AI followed those instructions throughout: discussing trade-offs, suggesting multiple approaches, and letting me make the final call on architectural decisions. We paired this with a structured workflow protocol (skills-4.0) that enforced commit discipline — decompose work into verifiable units, implement one at a time, verify, commit, then proceed. This kept the git history clean and prevented large, unstructured commits at the end. The AI also assisted with CSS architecture, responsive layout decisions, accessibility audits, and code review before presenting changes.

## Author

- GitHub - [AskTiba](https://github.com/AskTiba)
- Frontend Mentor - [@AskTiba](https://www.frontendmentor.io/profile/AskTiba)
- LinkedIn - [Anthony Tibamwenda](https://www.linkedin.com/in/anthony-tibamwenda-64144820b/)
- Medium - [@asktiba](https://medium.com/@asktiba)

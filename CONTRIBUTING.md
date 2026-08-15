# Contributing to AccessWidget

First off, thank you for considering contributing to AccessWidget! It's people like you that make open-source software such a great community to learn, inspire, and create.

## Code of Conduct

By participating in this project, you are expected to uphold a welcoming and inclusive environment. Please treat all maintainers and contributors with respect.

## How Can I Contribute?

### Reporting Bugs
If you find a bug, please create an issue on GitHub. Include:
- Your browser and operating system.
- Steps to reproduce the bug.
- Expected vs actual behavior.
- *Note: If you find a security vulnerability, please refer to [SECURITY.md](SECURITY.md) instead.*

### Suggesting Enhancements
Have an idea for a new accessibility feature or filter? We'd love to hear it! Open an issue on GitHub describing your idea, the problem it solves, and how it aligns with WCAG guidelines.

### Pull Requests
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/amazing-feature`).
3. Make your changes in `accessibility.js` or `styles.css`.
4. Test your changes locally by opening `index.html` in your browser.
5. Ensure your code follows the existing style (vanilla JS, no external libraries).
6. Commit your changes (`git commit -m 'Add amazing feature'`).
7. Push to the branch (`git push origin feature/amazing-feature`).
8. Open a Pull Request!

## Development Guidelines

- **Zero Dependencies**: This widget is strictly vanilla JavaScript, CSS, and HTML. Do NOT introduce packages or external libraries (e.g., jQuery, React, Tailwind).
- **Performance**: Ensure that any new event listeners are properly debounced or throttled (using `requestAnimationFrame` where appropriate) to prevent degrading host site performance.
- **Shadow DOM**: All widget UI changes must be encapsulated within the Shadow DOM defined in `accessibility.js` to avoid CSS conflicts.

Thank you for contributing! 🚀

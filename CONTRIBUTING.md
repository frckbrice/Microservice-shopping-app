# Contributing Guidelines

Thank you for your interest in contributing to this project. This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Run tests: `make test`
6. Commit your changes: `git commit -m "Add feature"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Code Standards

### Java Services

- Follow Java naming conventions
- Use Spring Boot best practices
- Write unit tests with JUnit
- Ensure code compiles without warnings
- Format code using your IDE's formatter

### Node.js Service

- Follow ESLint rules
- Use async/await for asynchronous operations
- Write tests with Jest
- Use meaningful variable names
- Add JSDoc comments for public functions

### Python Service

- Follow PEP 8 style guide
- Use type hints where appropriate
- Write tests with pytest
- Use meaningful variable names
- Add docstrings for functions and classes

## Testing Requirements

- All new features must include tests
- Maintain or improve test coverage
- Tests must pass before submitting PR
- Include integration tests for new endpoints

## Commit Messages

Use clear, descriptive commit messages:
- Start with a verb (Add, Fix, Update, Remove)
- Be specific about what changed
- Reference issue numbers if applicable

Examples:
- `Add health check endpoint to notification service`
- `Fix product inventory update bug`
- `Update README with deployment instructions`

## Pull Request Process

1. Ensure all tests pass
2. Update documentation if needed
3. Add description of changes
4. Reference related issues
5. Request review from maintainers

## Questions?

Open an issue for questions or discussions about the project.


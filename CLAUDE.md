# CLAUDE.md - AI Assistant Guide for Lapu

This file provides guidance for AI assistants working with the Lapu codebase.

## Project Overview

**Lapu** is a project under development. This document will be updated as the codebase evolves.

<!-- TODO: Add project description, purpose, and goals -->

## Repository Structure

```
lapu/
├── CLAUDE.md          # AI assistant guidelines (this file)
└── .git/              # Git repository
```

<!-- As the project grows, update this structure to reflect:
- src/                 # Source code
- tests/               # Test files
- docs/                # Documentation
- config/              # Configuration files
-->

## Development Setup

### Prerequisites

<!-- List required tools, runtimes, and versions -->
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd lapu

# Install dependencies (update when package manager is chosen)
# npm install / yarn install / pip install -r requirements.txt
```

### Environment Configuration

<!-- Document any required environment variables -->
```bash
# Copy example environment file
# cp .env.example .env
```

## Development Workflows

### Branch Naming Convention

- Feature branches: `feature/<description>`
- Bug fixes: `fix/<description>`
- Documentation: `docs/<description>`
- Refactoring: `refactor/<description>`

### Commit Message Format

Follow conventional commits:
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

### Pull Request Process

1. Create a feature branch from main
2. Make changes and commit
3. Push branch and create PR
4. Request review
5. Address feedback
6. Merge after approval

## Code Conventions

### General Guidelines

- Write clear, self-documenting code
- Add comments for complex logic
- Keep functions focused and small
- Follow DRY (Don't Repeat Yourself) principles
- Handle errors appropriately

### File Organization

<!-- Update based on project structure -->
- Group related functionality together
- Use clear, descriptive file names
- Maintain consistent directory structure

## Testing

### Running Tests

```bash
# Update with actual test commands
# npm test / pytest / go test ./...
```

### Test Coverage

<!-- Document coverage requirements and how to check -->

### Writing Tests

- Write tests for new features
- Maintain existing test coverage
- Use descriptive test names
- Test edge cases and error conditions

## Building and Deployment

### Build Commands

```bash
# Update with actual build commands
# npm run build / make build
```

### Deployment

<!-- Document deployment process and environments -->

## Key Files and Directories

| Path | Description |
|------|-------------|
| `CLAUDE.md` | AI assistant guidelines |
| <!-- Add more as project grows --> | |

## Common Tasks for AI Assistants

### When Adding New Features

1. Understand the existing codebase structure
2. Follow established patterns and conventions
3. Add appropriate tests
4. Update documentation as needed
5. Create focused, reviewable commits

### When Fixing Bugs

1. Reproduce the issue first
2. Identify root cause
3. Write a test that catches the bug
4. Implement the fix
5. Verify all tests pass

### When Refactoring

1. Ensure tests exist for affected code
2. Make incremental changes
3. Run tests after each change
4. Keep commits atomic and focused

## Dependencies

<!-- List major dependencies and their purposes -->

## API Documentation

<!-- Document any APIs, endpoints, or interfaces -->

## Troubleshooting

### Common Issues

<!-- Document known issues and solutions -->

## Security Considerations

- Never commit secrets or credentials
- Use environment variables for sensitive data
- Follow security best practices for the chosen stack
- Validate and sanitize all inputs

## Performance Guidelines

<!-- Document performance requirements and optimization strategies -->

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes following the conventions above
4. Submit a pull request

## Additional Resources

<!-- Links to external documentation, wikis, or related projects -->

---

## Updating This Document

This CLAUDE.md should be updated when:
- New technologies or dependencies are added
- Development workflows change
- New conventions are established
- Project structure evolves significantly

Keep this document current to ensure AI assistants can effectively work with the codebase.

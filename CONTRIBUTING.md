# Contributing to Explore India

Thank you for your interest in contributing to Explore India! This document provides guidelines for contributing to the project.

## 🎯 Ways to Contribute

1. **Content Contributions** - Add destinations, improve descriptions, verify information
2. **Code Contributions** - Fix bugs, add features, improve performance
3. **Design Contributions** - UI/UX improvements, accessibility enhancements
4. **Documentation** - Improve docs, add examples, translate content
5. **Testing** - Write tests, report bugs, verify fixes

## 🚀 Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/explore-india.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Run tests: `npm run test && npm run test:unit`
6. Run linting: `npm run lint`
7. Commit your changes: `git commit -m "feat: your feature description"`
8. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## 📝 Content Contribution Guidelines

### Adding a New Destination

1. **Verify Information**: Use official sources (government websites, ASI, UNESCO, tourism boards)
2. **Required Fields**:
   - Name, slug, category
   - State, district
   - Coordinates (latitude, longitude)
   - Short description (max 500 chars)
   - Full description with history/significance
   - Practical info (hours, fees, transport)
   - At least 1 primary image
3. **Verification**: Mark fields with verification status and cite sources
4. **Images**: Use high-quality, properly licensed images with photographer credit

### Writing Style

- **Tone**: Informative, respectful, inspiring
- **Language**: English primary, Telugu/Devanagari terms where appropriate
- **Length**: Comprehensive but concise
- **Accuracy**: Factual, verified, up-to-date

### Source Citation

Always cite sources in the `sourceReferences` array:
- Official government websites
- ASI (Archaeological Survey of India)
- UNESCO World Heritage listings
- State tourism board websites
- Peer-reviewed publications
- Field visits (note date and observer)

## 💻 Code Contribution Guidelines

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Follow configured rules
- **Prettier**: Auto-format on save
- **Components**: Functional components with TypeScript
- **Hooks**: Custom hooks for reusable logic

### Component Guidelines

- **Single Responsibility**: Each component does one thing well
- **Reusability**: Design for reuse across pages
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance**: Memoization, lazy loading, code splitting

### API Design

- **RESTful**: Standard HTTP methods and status codes
- **Validation**: Zod schemas for all inputs
- **Error Handling**: Consistent error responses
- **Pagination**: Cursor or offset-based with limits
- **Rate Limiting**: Respectful defaults

### Database

- **Migrations**: Always use Prisma migrations
- **Seeds**: Idempotent seed scripts
- **Indexes**: Add for query performance
- **Constraints**: Foreign keys, unique constraints

## 🧪 Testing

### Unit Tests
- Test business logic, utilities, validators
- Target: >80% coverage
- File naming: `*.test.ts`

### E2E Tests
- Test critical user flows
- File naming: `*.spec.ts`
- Use Playwright

### Running Tests

```bash
# Unit tests
npm run test:unit

# E2E tests
npm run test

# With coverage
npm run test:unit -- --coverage
```

## 🔍 Pull Request Process

1. **Title**: Clear, descriptive (e.g., "feat: add Ramappa Temple destination")
2. **Description**: What, why, how
3. **Checklist**:
   - [ ] Tests pass
   - [ ] Linting passes
   - [ ] No TypeScript errors
   - [ ] Accessibility verified
   - [ ] Mobile responsive
   - [ ] Documentation updated
3. **Review**: At least 1 approval required
4. **Merge**: Squash and merge

## 🏷️ Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Tests
- `chore`: Maintenance

Examples:
```
feat(destinations): add Ramappa Temple with full details
fix(search): handle empty query in autocomplete
docs(readme): update installation instructions
```

## 🌐 Internationalization

- Primary: English
- Secondary: Telugu, Hindi (Devanagari)
- Use `font-telugu` and `font-devanagari` classes for native script
- Date formats: DD/MM/YYYY (Indian standard)
- Currency: ₹ (Indian Rupee)

## ♿ Accessibility

- WCAG 2.1 AA compliance
- Semantic HTML5
- ARIA labels and roles
- Keyboard navigation
- Color contrast ratios
- Alt text for all images
- Focus indicators
- Screen reader testing

## 📱 Mobile-First

- Test on real devices
- Touch targets: 44x44px minimum
- Viewport meta tag
- Responsive images
- Progressive enhancement

## 🔒 Security

- Never commit secrets
- Validate all inputs
- Sanitize outputs
- Use HTTPS in production
- Content Security Policy
- Rate limiting
- Dependency scanning

## 📞 Getting Help

- **Discord**: [Join our community](#)
- **GitHub Issues**: Bug reports, feature requests
- **Email**: dev@exploreindia.com

## 🙏 Recognition

Contributors will be recognized in:
- README contributors section
- Release notes
- Annual contributor highlights

Thank you for making Explore India better! 🇮🇳
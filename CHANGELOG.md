# Changelog

All notable changes to Explore India will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial project structure with Next.js 14, TypeScript, Tailwind CSS
- PostgreSQL + PostGIS database schema with full geographic hierarchy
- Prisma ORM with complete models for destinations, states, districts, cities
- NextAuth.js authentication with email/password and Google OAuth
- Admin dashboard for content management
- Destination detail pages with tabs (Overview, Plan Visit, Map, Nearby, Photos)
- Interactive maps using Leaflet + OpenStreetMap
- Full-text search with PostgreSQL and autocomplete
- Travel planner with multi-day itinerary creation
- User accounts with favorites and saved itineraries
- Verification system for tracking information accuracy
- Telangana seed data (33 districts, 20+ destinations)
- Responsive UI with Indian landscape color palette
- Accessibility features (WCAG AA target)
- E2E tests with Playwright and unit tests with Jest

### Changed
- N/A

### Fixed
- N/A

## [0.1.0] - 2024-12-16

### Added
- Initial project scaffolding
- Core architecture and tech stack decisions
- Database schema design
- Component library foundation
- Design system with Indian landscape palette
- Development workflow scripts

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 0.1.0 | 2024-12-16 | Initial project setup and architecture |
| Unreleased | - | Full feature implementation |

---

## Release Process

1. Update version in `package.json`
2. Update CHANGELOG.md
3. Create git tag: `git tag -a v0.1.0 -m "Release v0.1.0"`
4. Push tag: `git push origin v0.1.0`
5. GitHub Actions builds and deploys
6. Create GitHub Release with changelog

---

## Migration Guide

### From 0.0.0 to 0.1.0

This is the initial release. No migration needed.

Future versions will include migration guides here.
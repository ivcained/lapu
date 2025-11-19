# CLAUDE.md - AI Assistant Guide for Lapu

This file provides guidance for AI assistants working with the Lapu codebase.

## Project Overview

**Lapu** is a Farcaster Mini App built with Next.js 15, React 19, Tailwind CSS 4, and the Farcaster Mini App SDK. It provides a template for building interactive applications that run within the Farcaster ecosystem.

### Tech Stack

- **Framework**: Next.js 15.4 (App Router)
- **Language**: JavaScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui with Radix UI primitives
- **Blockchain**: Wagmi + Viem (Base chain)
- **Farcaster SDK**: @farcaster/miniapp-sdk

## Repository Structure

```
lapu/
├── CLAUDE.md                    # AI assistant guidelines (this file)
├── package.json                 # Dependencies and scripts
├── next.config.mjs              # Next.js configuration
├── jsconfig.json                # JavaScript path aliases
├── postcss.config.mjs           # PostCSS/Tailwind configuration
├── components.json              # shadcn/ui configuration
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── public/                      # Static assets
└── src/
    ├── app/                     # Next.js App Router pages
    │   ├── layout.js            # Root layout
    │   ├── page.js              # Home page
    │   ├── globals.css          # Global styles
    │   ├── loading.js           # Loading state
    │   ├── not-found.js         # 404 page
    │   ├── api/
    │   │   └── auth/
    │   │       └── route.js     # Auth API endpoint
    │   └── miniapp/
    │       ├── layout.js        # MiniApp layout with providers
    │       └── page.js          # MiniApp main page
    ├── components/
    │   ├── NoMiniApp.js         # Fallback for non-Farcaster contexts
    │   └── ui/                  # UI components (Button, Card, Badge)
    ├── lib/
    │   ├── utils.js             # Utility functions (cn)
    │   └── wagmiConfig.js       # Wagmi blockchain configuration
    └── Providers/
        ├── Providers.js         # Combined providers wrapper
        └── MiniAppContext.js    # Farcaster SDK context
```

## Development Setup

### Prerequisites

- Node.js 22.11.0 or higher (required by Farcaster SDK)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd lapu

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Configuration

Required environment variables (see `.env.example`):

- `NEXT_PUBLIC_URL` - Your app's public URL
- `FARCASTER_MANIFEST_URL` - Farcaster hosted manifest URL (from Developer Tools)
- `NEYNAR_API_KEY` (optional) - For enhanced Farcaster API functionality
- `JWT_SECRET` (optional) - For session management

## Development Workflows

### Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Testing Locally

1. Start the dev server: `npm run dev`
2. Use Cloudflare Tunnel or ngrok to expose localhost
3. Test in Warpcast Embed tool: https://warpcast.com/~/developers/mini-apps/embed

### Publishing

1. Register your app in Farcaster Developer Tools
2. Get your hosted manifest URL
3. Update `FARCASTER_MANIFEST_URL` in your environment
4. Deploy to Vercel or your preferred platform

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

## Code Conventions

### General Guidelines

- Use functional components with hooks
- Prefer `"use client"` directive only when necessary
- Follow Next.js App Router conventions
- Use path aliases (`@/`) for imports
- Handle errors appropriately in async operations

### Component Patterns

- UI components go in `src/components/ui/`
- Page-specific components go near their page
- Providers wrap the app at the layout level
- Use the `useMiniApp` hook for Farcaster context

### Styling

- Use Tailwind CSS utility classes
- Use CSS variables for theming (defined in globals.css)
- Use the `cn()` utility for conditional classes

## Key Files and Directories

| Path | Description |
|------|-------------|
| `src/app/miniapp/page.js` | Main mini app interface |
| `src/Providers/MiniAppContext.js` | Farcaster SDK initialization |
| `src/lib/wagmiConfig.js` | Blockchain wallet configuration |
| `src/app/api/auth/route.js` | Authentication API endpoint |
| `next.config.mjs` | Farcaster manifest redirect |

## Dependencies

### Production

- `@farcaster/miniapp-sdk` - Farcaster Mini App SDK
- `@farcaster/miniapp-wagmi-connector` - Wagmi connector for Farcaster
- `wagmi` / `viem` - Blockchain interactions
- `@tanstack/react-query` - Server state management
- `lucide-react` - Icons
- `class-variance-authority` - Component variants

### Development

- `tailwindcss` / `@tailwindcss/postcss` - Styling
- `tw-animate-css` - Animations

## API Documentation

### POST /api/auth

Authenticates a Farcaster user.

**Request:**
```json
{
  "fid": 12345
}
```

**Response:**
```json
{
  "fid": 12345,
  "authenticated": true,
  "timestamp": 1700000000000
}
```

## Troubleshooting

### Common Issues

**"Infinite loading screen"**
- Ensure `sdk.actions.ready()` is called after app initialization
- Check that you're running within a Farcaster client

**"Mini App Not Available" error**
- The app must run within Warpcast or another Farcaster client
- Test using the Warpcast Embed tool with a public URL

**Wallet connection issues**
- Ensure wagmiConfig uses the `farcasterMiniApp` connector
- Check that Base chain is configured

## Security Considerations

- Never commit `.env` or `.env.local` files
- Use environment variables for all sensitive data
- Validate FID and user data from Farcaster SDK
- Implement proper authentication for protected routes
- Sanitize all user inputs

## Additional Resources

- [Farcaster Mini Apps Documentation](https://miniapps.farcaster.xyz/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

---

## Updating This Document

This CLAUDE.md should be updated when:
- New technologies or dependencies are added
- Development workflows change
- New conventions are established
- Project structure evolves significantly

Keep this document current to ensure AI assistants can effectively work with the codebase.

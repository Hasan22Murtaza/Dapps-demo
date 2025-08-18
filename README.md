# HyperVent Platform

HyperVent is a comprehensive DeFi platform built with a modern monorepo architecture, featuring multiple applications that share a common UI component library built with shadcn/ui.

## Structure

```
teamhvn/
├── apps/
│   ├── factory/      # Factory application
│   ├── launchpad/    # Launchpad application
│   ├── swap/         # Swap application
│   ├── referrals/    # Referrals application
│   ├── docs/         # Documentation app
│   └── web/          # Web app
├── packages/
│   ├── ui/           # Shared UI components (shadcn/ui)
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 22+ 
- pnpm

### Installation

Install dependencies for the entire monorepo.

### Development

Start all applications in development mode or run a specific application.

### Building

Build all applications or build a specific application.

## Shared UI Components

The `packages/ui` package contains shared shadcn/ui components that can be used across all applications.

### Using Components

Import components from the shared UI package in any application.

### Adding New Components

To add new shadcn/ui components to the shared library, use the shadcn/ui CLI in the UI package directory.

### Available Components

- Button
- Card
- Additional components can be installed as needed

## Applications

### Factory
- **Purpose**: Factory management and operations
- **Port**: 3000 (default)

### Launchpad
- **Purpose**: Project launch and management
- **Port**: 3001

### Swap
- **Purpose**: Token swapping functionality
- **Port**: 3002

### Referrals
- **Purpose**: Referral system management
- **Port**: 3003

## Styling

All applications use Tailwind CSS with shadcn/ui design tokens. The shared UI package provides:

- Consistent color scheme
- Typography system
- Component variants
- Dark mode support

## Development Workflow

1. **Adding new components**: Use shadcn/ui CLI in the `packages/ui` directory
2. **Styling**: Use Tailwind CSS classes and shadcn/ui design tokens
3. **TypeScript**: All applications use strict TypeScript configuration
4. **Linting**: ESLint is configured across all packages

## Scripts

- `pnpm dev` - Start development servers
- `pnpm build` - Build all applications
- `pnpm lint` - Lint all packages
- `pnpm type-check` - Type check all packages

## Contributing

1. Create a feature branch
2. Make your changes
3. Add tests if applicable
4. Submit a pull request

## Repository

This project is part of the HyperVent platform and can be found at:
https://github.com/Hyperventfi/Dapps.git

## License

[Add your license here]

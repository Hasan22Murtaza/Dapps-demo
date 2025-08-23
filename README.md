# HyperVent Platform

HyperVent is a comprehensive DeFi platform built with a modern monorepo architecture, featuring multiple decentralized applications (dApps) that share a common UI component library built with shadcn/ui and Radix UI.

## 🏗️ Project Structure

```
teamhvn/
├── apps/
│   ├── dashboard/    # Token management dashboard with advanced features
│   ├── factory/      # Token factory for creating new tokens
│   ├── launchpad/    # IDO launchpad for token sales
│   ├── swap/         # DEX swap interface with featured tokens
│   └── referrals/    # Referral system management
├── packages/
│   ├── ui/           # Shared UI components (shadcn/ui + Radix UI)
│   ├── eslint-config/    # Shared ESLint configuration
│   └── typescript-config/ # Shared TypeScript configuration
```

## 🚀 Applications

### Dashboard (`/apps/dashboard`)
- **Purpose**: Comprehensive token management dashboard
- **Features**: 
  - Launchpad management
  - Liquidity management
  - Token management (blacklist, burn, tax changes, freeze/unfreeze)
  - Ownership controls
  - Withdrawal functionality
- **Port**: 3000 (default)

### Factory (`/apps/factory`)
- **Purpose**: Token creation and factory management
- **Features**:
  - Token factory interface
  - Liquidity pool creation
  - Token details management
- **Port**: 3001

### Launchpad (`/apps/launchpad`)
- **Purpose**: Initial DEX Offering (IDO) platform
- **Features**:
  - Project launch management
  - IDO card system
  - Token listings
  - Hero section with project showcase
- **Port**: 3002

### Swap (`/apps/swap`)
- **Purpose**: Decentralized exchange interface
- **Features**:
  - Token swapping functionality
  - Featured tokens showcase
  - Launch token interface
  - FAQ section
  - Hero section with swap interface
- **Port**: 3003

### Referrals (`/apps/referrals`)
- **Purpose**: Referral system management
- **Features**: Referral tracking and management
- **Port**: 3004

## 🛠️ Technology Stack

- **Framework**: Next.js 15.4.6 with React 19
- **Language**: TypeScript 5.9.2
- **Styling**: Tailwind CSS 4 with shadcn/ui
- **UI Components**: Radix UI primitives
- **Package Manager**: pnpm 9.0.0
- **Monorepo**: Turborepo
- **Build Tool**: Next.js with Turbopack
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📋 Prerequisites

- **Node.js**: 22+ (required)
- **pnpm**: 9.0.0+ (recommended)

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Hyperventfi/Dapps.git
   cd teamhvn
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

### Development

**Start all applications in development mode:**
```bash
pnpm dev
```

**Start a specific application:**
```bash
# Dashboard
cd apps/dashboard && pnpm dev

# Factory
cd apps/factory && pnpm dev

# Launchpad
cd apps/launchpad && pnpm dev

# Swap
cd apps/swap && pnpm dev

# Referrals
cd apps/referrals && pnpm dev
```

### Building

**Build all applications:**
```bash
pnpm build
```

**Build a specific application:**
```bash
cd apps/[app-name] && pnpm build
```

## 🎨 Shared UI Components

The `packages/ui` package contains shared shadcn/ui components that can be used across all applications.

### Available Components

- **Form Components**: Input, Label, Select, Checkbox, Switch
- **Layout Components**: Card, Accordion, Dialog, Sheet, Modal
- **Navigation**: Dropdown Menu, Tabs, Breadcrumb
- **Feedback**: Alert Dialog, Toast, Tooltip, Progress
- **Data Display**: Table, Badge
- **Utilities**: Button, Avatar, Carousel

### Using Components

```tsx
import { Button } from "@repo/ui/components/ui/button";
import { Card } from "@repo/ui/components/ui/card";

// Use in any application
```

### Adding New Components

To add new shadcn/ui components to the shared library:

```bash
cd packages/ui
pnpm generate:component
```

## 🔧 Development Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all development servers |
| `pnpm build` | Build all applications |
| `pnpm lint` | Lint all packages |
| `pnpm check-types` | Type check all packages |
| `pnpm format` | Format code with Prettier |

## 🎯 Key Features

- **Monorepo Architecture**: Efficient code sharing and development workflow
- **Modern UI/UX**: Built with shadcn/ui and Radix UI for accessibility
- **Type Safety**: Full TypeScript support across all applications
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance**: Next.js 15 with Turbopack for fast development
- **Scalability**: Modular architecture for easy feature additions

## 🏗️ Architecture Benefits

- **Code Reusability**: Shared UI components and configurations
- **Consistent Development**: Unified tooling and standards
- **Efficient Testing**: Shared testing configurations and utilities
- **Easy Deployment**: Independent deployment of applications
- **Team Collaboration**: Clear separation of concerns

## 📁 Package Structure

### Apps
Each app is a standalone Next.js application with its own:
- Routing and pages
- Components and hooks
- API routes
- Styling and assets

### Packages
- **UI**: Reusable component library
- **ESLint Config**: Shared linting rules
- **TypeScript Config**: Shared TypeScript settings

## 🔄 Development Workflow

1. **Feature Development**: Work in the specific app directory
2. **Component Sharing**: Add reusable components to `packages/ui`
3. **Configuration**: Update shared configs in respective packages
4. **Testing**: Test changes across affected applications
5. **Building**: Use Turborepo for efficient builds

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📄 License

This project is part of the HyperVent platform. Please refer to the project maintainers for licensing information.

## 🔗 Repository

- **GitHub**: https://github.com/Hyperventfi/Dapps.git
- **Platform**: HyperVent DeFi Platform

## 📞 Support

For support and questions, please open an issue on GitHub or contact the HyperVent team.

---

**Built with ❤️ by the HyperVent Team**

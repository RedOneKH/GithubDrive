# Material React Dashboard

A modern, type-safe dashboard template built with **React 19**, **MUI v7**, and **TanStack Query**.

## 🚀 Key Features

-   **TypeScript**: Full type safety across the entire application.
-   **TanStack Query**: Efficient server-side state management and caching.
-   **React Hook Form & Zod**: Schema-based form validation and handling.
-   **MUI (Material UI)**: Modern UI components with a custom "Material" design language.
-   **Auth System**: Context-based authentication with protected routes (Guards).
-   **Modular Theming**: Highly customizable theme system with support for CSS variables.

## 📁 Project Structure

```text
src/
├── api/             # API services and TanStack Query hooks
├── assets/          # Static assets (images, fonts, etc.)
├── contexts/        # Global React Contexts (Auth, Config)
├── hooks/           # Custom reusable React hooks
├── layout/          # Layout components (Main, Minimal, Guards)
├── menu-items/      # Sidebar navigation configuration
├── routes/          # Routing definitions and Error Boundary
├── themes/          # MUI theme customization and overrides
├── ui-component/    # Reusable shared UI components
├── utils/           # Utility functions (fetcher, helpers)
└── views/           # Page-level components (Dashboard, Login, etc.)
```

## 🛠️ Tech Stack

-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite 7](https://vitejs.dev/)
-   **UI Library**: [MUI v7](https://mui.com/)
-   **State Management**: [TanStack Query v5](https://tanstack.com/query/latest)
-   **Form Management**: [React Hook Form](https://react-hook-form.com/)
-   **Validation**: [Zod](https://zod.dev/)
-   **Routing**: [React Router v7](https://reactrouter.com/)

## 📖 Documentation

-   [Design System](./DESIGN_SYSTEM.md): Detailed guide on colors, typography, and styling.
-   [API Guidelines](./API_GUIDELINES.md): How to onboard new endpoints and use TanStack Query.

## 🏁 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18+)
-   [Yarn](https://yarnpkg.com/) (Recommended)

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    yarn install
    # or
    npm install
    ```
3.  Set up environment variables:
    Create a `.env` file in the root and add your API URL:
    ```env
    VITE_APP_API_URL=your_api_url_here
    ```

### Development

Run the development server:
```bash
yarn start
# or
npm run start
```

### Build

Create a production build:
```bash
yarn build
# or
npm run build
```

## 📝 License

This project is licensed under the MIT License.

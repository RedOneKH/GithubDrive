# Design System - Material React Dashboard

This document describes the core design principles, visual styles, and UI components used in the Material React dashboard template.

## 1. Design Principles
- **Modern & Clean**: Uses a spacious layout with subtle shadows and rounded corners to provide a contemporary feel.
- **Consistency**: High level of consistency across all components through a centralized theming system.
- **Accessibility**: Built on top of Material UI, ensuring standard accessibility patterns are followed.

## 2. Visual Identity

### Color Palette
The application uses a primary and secondary color scheme with multiple tonal variants.

| Palette | Light | Main | Dark | 200 | 800 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary** | `#e3f2fd` | `#2196f3` | `#1e88e5` | `#90caf9` | `#1565c0` |
| **Secondary** | `#ede7f6` | `#673ab7` | `#5e35b1` | `#b39ddb` | `#4527a0` |

**Functional Colors:**
- **Success**: `#00e676` (Main), `#00c853` (Dark)
- **Error**: `#f44336` (Main), `#c62828` (Dark)
- **Warning**: `#ffe57f` (Main), `#ffc107` (Dark)
- **Orange**: `#ffab91` (Main), `#d84315` (Dark)

**Greyscale:**
- **Grey 50**: `#f8fafc` (Background/Paper secondary)
- **Grey 100/200**: `#eef2f6` / `#e3e8ef` (Dividers/Borders)
- **Grey 500/600**: `#697586` / `#4b5565` (Secondary text)
- **Grey 700/900**: `#364152` / `#121926` (Primary text/Headings)

### Typography
The default font family is `Roboto` (configurable via `ConfigContext`).

| Style | Font Size | Weight | Line Height |
| :--- | :--- | :--- | :--- |
| **H1** | `2.125rem` | 700 | - |
| **H2** | `1.5rem` | 700 | - |
| **H3** | `1.25rem` | 600 | - |
| **H4** | `1rem` | 600 | - |
| **H5** | `0.875rem` | 500 | - |
| **H6** | `0.75rem` | 500 | - |
| **Body 1** | `0.875rem` | 400 | `1.334em` |
| **Body 2** | - | 400 | `1.5em` |
| **Subtitle 1** | `0.875rem` | 500 | - |
| **Caption** | `0.75rem` | 400 | - |

### Shadows & Elevation
The system uses a custom shadow strategy (defined in `src/themes/custom-shadows.tsx`) instead of standard MUI elevation:
- **Default**: Subtle border or very light shadow.
- **Card**: Optimized for readability with a specific `z1` shadow.

### Border Radius
- **Default**: `8px` (Configurable via `ConfigContext`).
- Applied to Cards, Buttons, Input fields, and Avatars.

## 3. Component Architecture

### Base Components (MUI Overrides)
Almost every MUI component is customized in `src/themes/overrides/` to match the design system:
- **Buttons**: Capitalized text, rounded corners, and custom padding.
- **Cards**: Minimalist style with specific padding and background.
- **Inputs**: Outlined by default with customized focus states.
- **Chips**: Compact design for status indicators.

### Custom UI Components (`src/ui-component/`)
Reusable components that extend MUI functionality:
- **MainCard**: The primary container for content sections.
- **SubCard**: Used for nested sections within a main card.
- **AnimateButton**: Provides scale-up/down feedback on click.
- **Transitions**: Predefined animations for page entries.

## 4. Configuration System
The design system is dynamic and can be modified at runtime via `ConfigContext`:
- **Theme Mode**: Light (Dark support infrastructure in place).
- **Preset Colors**: Default palette selection.
- **Font Family**: Global font adjustment.
- **Border Radius**: Global corner rounding adjustment.

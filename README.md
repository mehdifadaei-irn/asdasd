# Asset Exchange Platform

A high-performance Next.js application for displaying real-time asset and trade data with optimized static generation and accessibility features.

## Quick Start

### Installation & Running

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16 + React 19
- **Styling**: Tailwind CSS
- **Virtualization**: TanStack React Virtual
- **Language**: TypeScript
- **RTL Support**: Persian (فارسی)

## Performance Optimizations

### 1. Static Site Generation (SSG) with ISR

- **`force-static`** + **24-hour revalidation** reduces server load
- **`force-cache`** on all data fetches enables aggressive caching
- Static HTML served from CDN results in instant page loads

### 2. Virtual Scrolling

- Large tables use TanStack React Virtual
- Only renders visible rows → significant DOM reduction
- Smooth scrolling with thousands of items

### 3. Component Memoization

- `AssetTableRow` and `AssetTableEmptyRow` wrapped in `React.memo()`
- Prevents unnecessary re-renders in virtualized lists
- Key performance boost for dynamic table updates

### 4. Responsive Typography

- Mobile-first font scaling (`text-xs md:text-sm`)
- Readable on all devices without layout shifts
- Responsive table scrolling on mobile devices, supporting both vertical and horizontal navigation.

## Accessibility Improvements

| Feature                | Implementation                                       |
| ---------------------- | ---------------------------------------------------- |
| **Search Input**       | `aria-label="جستجو دارایی‌ها..."` for screen readers |
| **Table Headers**      | `scope="col"` attributes for semantic structure      |
| **SVG Icons**          | `aria-hidden="true"` + `role="presentation"`         |
| **Data Relationships** | Proper semantic HTML for assistive technologies      |

## Code Quality

- **Centralized Helpers**: `getAssetSymbol()`, `getAssetName()` eliminate duplication
- **Consistent Error Handling**: Console warnings for failed API requests
- **Type Safety**: Full TypeScript coverage with runtime type casting


## Environment

Create `.env`:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

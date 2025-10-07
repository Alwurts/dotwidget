# ChatKit Widget Exploration

A Next.js website to explore and analyze OpenAI's ChatKit `.widget` files. This project provides an interactive interface to visualize widget schemas, understand their structure, and learn about the ChatKit widget ecosystem.

## What Are .widget Files?

`.widget` files are JSON-based configuration files used by OpenAI's ChatKit framework. They define interactive UI components that can be rendered within conversational interfaces. Each widget file contains:

- **Template**: A stringified JSON structure with Jinja2-style placeholders
- **JSON Schema**: Validation schema for the widget's required data
- **Output Preview**: A pre-rendered example with sample data
- **Encoded Widget**: Base64-encoded original JSX-like source code

## Features

- 📁 **Direct `.widget` File Imports**: Load widget files as JSON modules using ES6 imports
- 🔍 **Interactive JSON Viewer**: Explore widget schemas with syntax highlighting
- 📚 **Widget Gallery**: Browse and analyze multiple widget examples
- 📖 **Detailed Documentation**: Learn about widget structure and components
- 🎨 **Beautiful UI**: Modern, responsive interface built with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd simple-dot-widget-exploration˝ß
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page with widget exploration
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── json-viewer.tsx   # CodeMirror-based JSON viewer
│   └── ui/               # UI components (shadcn/ui)
├── lib/                   # Utility functions
│   ├── utils.ts          # General utilities
│   └── load-all-widgets.ts  # Widget loading helpers
├── types/                 # TypeScript type definitions
│   └── widget.d.ts       # .widget file type definitions
└── widgets/              # .widget files
    ├── Flight Tracker.widget
    ├── Purchase Complete.widget
    └── ... (more widget files)
```

## Usage

### Importing Widget Files

Thanks to the custom Next.js configuration, you can import `.widget` files directly as JSON modules:

```typescript
// Import a specific widget
import flightWidget from "@/widgets/Flight Tracker.widget";

// Access widget properties
console.log(flightWidget.name);        // "Flight Tracker"
console.log(flightWidget.version);     // "1.0"
console.log(flightWidget.template);    // Stringified JSON template
console.log(flightWidget.jsonSchema);  // JSON Schema object
```

### Loading All Widgets

Use the helper utility to load all widgets at once:

```typescript
import { getAllWidgets, getWidgetByName } from '@/lib/load-all-widgets';

// Get all widgets as an array
const allWidgets = getAllWidgets();

// Find a specific widget by name
const flightWidget = getWidgetByName("Flight Tracker");
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI ChatKit Widgets](https://platform.openai.com/docs/guides/chatkit-widgets)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

---

## Next.js Configuration for .widget Files

This section documents the custom configuration required to load `.widget` files in Next.js.

### Overview

By default, Next.js doesn't recognize `.widget` files. We've configured both **Turbopack** (Next.js 15+ default) and **webpack** (fallback) to treat `.widget` files as JSON modules.

### Configuration Files

#### 1. `next.config.ts`

Add the following configuration to enable `.widget` file imports:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack configuration (used by default in Next.js 15+)
  turbopack: {
    rules: {
      "*.widget": {
        loaders: [],
        as: "*.json",
      },
    },
  },
  // Webpack configuration (fallback for when webpack is used)
  webpack: (config) => {
    // Add rule to treat .widget files as JSON modules
    config.module.rules.push({
      test: /\.widget$/,
      type: "json",
    });
    return config;
  },
};

export default nextConfig;
```

**Key points:**

- `turbopack.rules` tells Turbopack to process `.widget` files as JSON
- `webpack` configuration provides backward compatibility
- The `as: "*.json"` directive in Turbopack treats widget files as JSON modules

#### 2. `src/types/widget.d.ts`

Create TypeScript type definitions for `.widget` files:

```typescript
declare module "*.widget" {
  interface Widget {
    version: string;
    name: string;
    template: string;
    jsonSchema: {
      $schema: string;
      $id: string;
      type: string;
      properties: Record<string, unknown>;
      required?: string[];
      additionalProperties?: boolean;
    };
    outputJsonPreview: Record<string, unknown>;
    encodedWidget: string;
  }

  const value: Widget;
  export default value;
}
```

**Benefits:**

- Full TypeScript IntelliSense support
- Type safety when accessing widget properties
- Auto-completion in your IDE

### How It Works

1. **Turbopack Processing** (Next.js 15+):
   - Turbopack encounters a `.widget` file import
   - The `rules` configuration matches `*.widget` pattern
   - `as: "*.json"` tells Turbopack to treat it as a JSON module
   - File contents are parsed as JSON and made available for import

2. **Webpack Processing** (fallback):
   - Webpack encounters a `.widget` file import
   - The rule with `test: /\.widget$/` matches
   - `type: "json"` tells webpack to use the built-in JSON loader
   - File is parsed as JSON and bundled accordingly

3. **TypeScript Support**:
   - The `.d.ts` file declares a module pattern for `*.widget` files
   - TypeScript compiler recognizes widget imports as valid modules
   - The `Widget` interface provides type information for all properties

### Troubleshooting

#### Build Error: "Unknown module type"

If you see this error:

```
Unknown module type
./src/widgets/Flight Tracker.widget
```

**Solution**: Ensure the `turbopack` configuration is present in `next.config.ts`. Next.js 15+ uses Turbopack by default, which requires explicit configuration for custom file types.

#### TypeScript Errors

If you see import errors in TypeScript:

```
Cannot find module '@/widgets/Flight Tracker.widget'
```

**Solution**:

1. Ensure `src/types/widget.d.ts` exists
2. Restart your TypeScript server in your IDE
3. Check that `tsconfig.json` includes the `src/types` directory

#### Module Resolution Issues

If imports work in development but fail in production:

**Solution**:

1. Verify both `turbopack` and `webpack` configurations are present
2. Check that `.widget` files are not in `.gitignore`
3. Ensure widget files are in the `src/` directory (or configured paths)

### References

- [Next.js Turbopack Configuration](https://nextjs.org/docs/app/api-reference/next-config-js/turbo)
- [Webpack Module Types](https://webpack.js.org/configuration/module/#ruletype)
- [TypeScript Module Declaration](https://www.typescriptlang.org/docs/handbook/modules.html#ambient-modules)

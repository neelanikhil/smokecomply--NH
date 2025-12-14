# SmokeComply NH

A Next.js application for NH smoke shops to track inventory, manage sales, and generate NHLC reports.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: ShadCN UI
- **Icons**: Lucide React

## Getting Started

### Installation

First, install the dependencies:

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

Build the production application:

```bash
npm run build
```

### Run Production

Start the production server:

```bash
npm start
```

## Project Structure

```
smoke/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Login page (/)
│   ├── signup/            # Signup page
│   ├── onboarding/        # Onboarding flow
│   │   ├── step1/         # Store information
│   │   ├── step2/         # Suppliers
│   │   └── step3/         # Product categories
│   ├── dashboard/         # Main dashboard
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # ShadCN UI components
│   └── logo.tsx          # Logo component
├── lib/                  # Utilities
│   └── utils.ts          # Helper functions
└── public/               # Static assets
```

## Features

- ✅ User authentication (login/signup)
- ✅ Multi-step onboarding flow
- ✅ Store information collection
- ✅ Supplier management
- ✅ Product category selection
- ✅ Responsive design
- ✅ Accessible UI components

## Pages

1. **Login** (`/`) - User sign-in
2. **Signup** (`/signup`) - New account creation
3. **Onboarding Step 1** (`/onboarding/step1`) - Store details
4. **Onboarding Step 2** (`/onboarding/step2`) - Add suppliers
5. **Onboarding Step 3** (`/onboarding/step3`) - Select product categories
6. **Dashboard** (`/dashboard`) - Main application interface

## License

Licensed NH Smoke Shops Only

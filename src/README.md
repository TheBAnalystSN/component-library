# Component Library — Lab 1

## Overview

This repository contains a small, type-safe React component library built with TypeScript. It demonstrates component creation, prop typing, composition, and basic tests for the following components:

- `AlertBox` — displays alerts (success, error, warning, info).
- `UserProfileCard` — shows user info with optional sections and an edit callback.
- `ProductDisplay` — displays product details, stock status, and an Add to Cart callback.

## Folder structure

src/
components/
AlertBox/
AlertBox.tsx
AlertBox.test.tsx
UserProfileCard/
UserProfileCard.tsx
UserProfileCard.test.tsx
ProductDisplay/
ProductDisplay.tsx
ProductDisplay.test.tsx
types/
index.ts
App.tsx
main.tsx
README.md
reflection.md

## Setup

1. Install dependencies:

```bash
npm install

npm run dev

npm run test

Component API
AlertBox

Props

type: 'success' | 'error' | 'warning' | 'info' — required

message: string — required

onClose?: () => void — optional callback when close button is clicked

children?: React.ReactNode — optional extra content

Notes

Adds role attribute for basic accessibility (e.g., role="alert-success").

If onClose is not provided, the close button is not rendered.

Usage
<AlertBox type="success" message="Saved!" onClose={() => setShow(false)}>
  <p className="text-sm">You can continue.</p>
</AlertBox>

UserProfileCard

Props

user: User — required (see types)

showEmail?: boolean — defaults to false

showRole?: boolean — defaults to false

onEdit?: (userId: string) => void — optional

children?: React.ReactNode

Usage
<UserProfileCard user={user} showEmail showRole onEdit={(id) => alert(id)}>
  <div>Extra info</div>
</UserProfileCard>

ProductDisplay

Props

product: Product — required (see types)

showDescription?: boolean — defaults to false

showStockStatus?: boolean — defaults to false

onAddToCart?: (productId: string) => void — optional

children?: React.ReactNode

Usage
<ProductDisplay product={product} showDescription showStockStatus onAddToCart={handleAdd}>
  <div>Free shipping</div>
</ProductDisplay>

Testing

This project uses vitest and @testing-library/react.
Run:
npm run test

Submission

Ensure all files are committed.

Push to a GitHub repository.

Submit the GitHub repo link through Canvas.

References / Acknowledgements

Vite (React + TS template)

React Testing Library
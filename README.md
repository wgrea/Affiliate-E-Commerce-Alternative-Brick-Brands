This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

# Install dependencies (if you haven’t already)
npm install

# Build the site for production
npm run build

# Run the development server
npm run dev

# Start the production server (after build)
npm start

# Optional: Check for linting issues
npm run lint

# Optional: Type-check your code
npm run type-check


Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


What I plan to add:
Gallery -> Might want to do this first
AI Personalized Recommendations -> Shoot for 20 products


🧠 Reminder: This is a React (Next.js) project.

Make all text content React-safe:
- Escape `'` with `&apos;` OR wrap in {""}
- Escape `"` with `&quot;` OR wrap in {""}
- Escape `&` with `&amp;`
- Replace `<` with `&lt;` and `>` with `&gt;`
- Fix encoding issues (ΓÇö → — or -)

Use Next.js components:
- Replace `<a href="/path">` with `<Link href="/path">`
- Import: `import Link from 'next/link';`
- Replace `<img>` with `<Image>` from `next/image`

Keep code intact:
- Don't modify JSX syntax, props, or logic
- Only fix text content strings

Must pass ESLint rules:
- react/no-unescaped-entities
- @next/next/no-html-link-for-pages
- @next/next/no-img-element
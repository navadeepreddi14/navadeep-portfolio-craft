# Portfolio Craft · React and TypeScript

A component-based portfolio built with Vite, Tailwind CSS and Framer Motion.

## Local preview

With Node.js and npm installed, run these commands from the project root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run lint` and `npm run build` before publishing. Use `npm run preview` to inspect the output.

## Content map

- [Page layout](src/pages/Index.tsx) controls section order.
- [Introduction](src/components/portfolio/HeroSection.tsx) contains the headline and primary actions.
- [Projects](src/components/portfolio/ProjectsSection.tsx) defines project cards and their destinations.
- [Navigation](src/components/portfolio/Navigation.tsx) should match the section IDs.

Check keyboard access, mobile navigation and external links when updating project content.

[Original Lovable workspace](https://lovable.dev/projects/036372e8-f276-4e8f-be85-5add1aba7c60)

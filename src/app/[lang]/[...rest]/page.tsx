import { notFound } from "next/navigation";

// any unknown page under /en or /ar ends up in [lang]/not-found.tsx
export default function UnmatchedRoute() {
  notFound();
}

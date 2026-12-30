import { createFileRoute } from "@tanstack/react-router";
import { LetterPage } from "@/components/apology/letter-page";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <LetterPage />;
}

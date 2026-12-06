import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/uk";

export const Route = createFileRoute("/uk")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

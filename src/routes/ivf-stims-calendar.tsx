import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/ivf-stims-calendar";

export const Route = createFileRoute("/ivf-stims-calendar")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

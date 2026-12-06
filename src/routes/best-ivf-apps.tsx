import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/best-ivf-apps";

export const Route = createFileRoute("/best-ivf-apps")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/cove-ivf-vs-embie";

export const Route = createFileRoute("/cove-ivf-vs-embie")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

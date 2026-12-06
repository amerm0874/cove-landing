import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/cove-ivf-vs-berry";

export const Route = createFileRoute("/cove-ivf-vs-berry")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

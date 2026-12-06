import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/cove-ivf-vs-embraya";

export const Route = createFileRoute("/cove-ivf-vs-embraya")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

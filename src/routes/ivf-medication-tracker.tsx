import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/ivf-medication-tracker";

export const Route = createFileRoute("/ivf-medication-tracker")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

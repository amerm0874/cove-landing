import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/pio-injection-site-tracker";

export const Route = createFileRoute("/pio-injection-site-tracker")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

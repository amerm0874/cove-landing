import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/egg-freezing-tracker";

export const Route = createFileRoute("/egg-freezing-tracker")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

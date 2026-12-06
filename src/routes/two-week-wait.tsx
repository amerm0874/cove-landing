import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/two-week-wait";

export const Route = createFileRoute("/two-week-wait")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

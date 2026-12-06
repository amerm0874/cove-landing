import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/trigger-shot-reminder";

export const Route = createFileRoute("/trigger-shot-reminder")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

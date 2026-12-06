import { createFileRoute } from "@tanstack/react-router";
import { LandingPageView, landingHead } from "@/components/landing-page";

const path = "/frozen-embryo-transfer";

export const Route = createFileRoute("/frozen-embryo-transfer")({
  head: () => landingHead(path),
  component: () => <LandingPageView path={path} />,
});

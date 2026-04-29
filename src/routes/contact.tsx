import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Charter Nexus Logistics" },
      { name: "description", content: "Request a charter. Submit your cargo parameters and our routing engine generates a quote within 4 hours." },
      { property: "og:title", content: "Contact — Charter Nexus Logistics" },
      { property: "og:description", content: "Request a charter. Quote in 4 hours." },
    ],
  }),
  component: () => (
    <main className="bg-background pt-20">
      <Contact />
    </main>
  ),
});

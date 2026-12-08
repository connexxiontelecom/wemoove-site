/** Copy for the shared-trip page (/track/{token}), which wraps the backoffice's live tracker. */
export const track = {
  meta: {
    title: "Follow a trip",
    description: "Follow a WeMoove trip live: where the car is, who is driving, and when it arrives.",
  },
  eyebrow: "Live trip",
  title: "Follow the trip",
  intro: "Someone shared their WeMoove ride with you. The map updates as the car moves.",
  frameTitle: "Live map of the shared WeMoove trip",
  loading: "Loading the trip…",
  invalid: {
    title: "This trip link isn't valid",
    body: "Check that you opened the full link that was shared with you.",
  },
  safety: {
    title: "Worried about this trip?",
    body: "Call WeMoove support any time and say you're following a shared trip.",
    link: { label: "How we keep riders safe", href: "/safety/passengers" },
  },
  app: {
    title: "Ride with WeMoove",
    body: "Ride solo, or Tag along and pay less.",
  },
  privacy: "Only people with this link can see the trip. It stops working after the ride.",
} as const;

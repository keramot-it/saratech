export const careers = {
  intro: "Want to join our amazing team? We're a group of engineers, designers and testers building products used across Japan, Bangladesh and beyond.",
  benefits: [
    {
      title: "Professional Development",
      body: "A budget and dedicated time for learning — conferences, courses and certifications that keep you at the top of your craft.",
    },
    {
      title: "Friendly Environment",
      body: "Small teams, open communication and managers who write code. Your ideas get heard on day one.",
    },
    {
      title: "Diverse Community",
      body: "Colleagues across Bangladesh, Japan and China, working on products for users on four continents.",
    },
    {
      title: "Extra Benefits",
      body: "Flexible hours, remote-friendly policies, performance bonuses and team retreats.",
    },
  ],
  contactEmail: "sales@saratechltd.com",
} as const;

export const openings: {
  title: string;
  type: string;
  location: string;
  summary: string;
}[] = [];

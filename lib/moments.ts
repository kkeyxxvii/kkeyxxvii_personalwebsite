/* Photos from events and team days. Every image is 4:5 (1080 × 1350),
   cropped in public/moments. `highlight` marks the few shown on the home page. */

export type MomentGroup = "Config India" | "Genea Fun Fest";

export type Moment = {
  src: string;
  alt: string;
  caption: string;
  group: MomentGroup;
  highlight?: boolean;
};

export const MOMENTS: Moment[] = [
  { src: "/moments/config-logo-wall.jpg", group: "Config India", highlight: true,
    caption: "The Figma wall at Config India.",
    alt: "Kartikey standing in front of a giant multicolour Figma logo on a black wall, holding a green tote bag" },
  { src: "/moments/config-green.jpg", group: "Config India",
    caption: "Outside Config India.",
    alt: "Kartikey standing in front of huge green Config letters outside the venue" },
  { src: "/moments/config-blue.jpg", group: "Config India",
    caption: "Between sessions at Config India.",
    alt: "Kartikey in a purple cap and Figma T-shirt in front of a blue sculpture with round holes" },
  { src: "/moments/config-expert-bar.jpg", group: "Config India",
    caption: "At the Figma Expert Bar.",
    alt: "Kartikey with a fellow attendee at the Figma Expert Bar, both wearing Config lanyards" },
  { src: "/moments/config-yellow.jpg", group: "Config India", highlight: true,
    caption: "Config India, day one.",
    alt: "Kartikey in a pink cap and green Figma T-shirt in front of a stack of large yellow blocks" },
  { src: "/moments/config-badge.jpg", group: "Config India", highlight: true,
    caption: "Badge up for the Config India keynote.",
    alt: "Kartikey's Config India attendee badge held up in front of the keynote stage and coloured lights" },
  { src: "/moments/funfest-2025-stage.jpg", group: "Genea Fun Fest",
    caption: "Speaking at Genea Fun Fest 2025.",
    alt: "Kartikey speaking into a microphone on stage in a Genea Fun Fest 2025 T-shirt" },
  { src: "/moments/funfest-2025-mona-figma.jpg", group: "Genea Fun Fest", highlight: true,
    caption: "The “Mona Figma of Genea” award, Fun Fest 2025.",
    alt: "Collage: Kartikey receiving the Mona Figma of Genea award on stage, speaking with a microphone, and the team cheering" },
  { src: "/moments/funfest-2025-award.jpg", group: "Genea Fun Fest",
    caption: "Team games and the awards night.",
    alt: "Collage: colleagues standing during a team game, with an inset of Kartikey presenting an award on stage" },
  { src: "/moments/funfest-2025-team-games.jpg", group: "Genea Fun Fest",
    caption: "Team rounds at Fun Fest 2025.",
    alt: "Collage: colleagues during a team game, an inset of teams in orange vests, and a colleague receiving an award" },
  { src: "/moments/funfest-2025-drums.jpg", group: "Genea Fun Fest",
    caption: "Drum circle, then the team photo.",
    alt: "Collage: colleagues playing djembe drums, above a cheering group photo of the Genea India team" },
  { src: "/moments/funfest-2025-celebration.jpg", group: "Genea Fun Fest",
    caption: "Vests in the air at Fun Fest 2025.",
    alt: "Collage: the Genea team throwing orange safety vests in the air around a painted Genea India banner" },
  { src: "/moments/funfest-2026-session.jpg", group: "Genea Fun Fest",
    caption: "Listening in at Genea Fun Fest 2026.",
    alt: "Kartikey seated in a session wearing a Genea Fun Fest 2026 T-shirt and name badge" },
];

export const MOMENT_GROUPS: MomentGroup[] = ["Config India", "Genea Fun Fest"];

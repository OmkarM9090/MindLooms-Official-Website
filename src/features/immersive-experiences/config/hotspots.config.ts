export type ArchitecturalHotspot = {
  id: string;
  position: [number, number, number];
  title: string;
  tag: string;
  text: string;
  focusPos: [number, number, number];
  focusTarget: [number, number, number];
};

export const ARCHITECTURAL_HOTSPOTS: ArchitecturalHotspot[] = [
  {
    id: "deck",
    position: [-3.2, 2.0, 4.4],
    title: "Amenity deck & reflecting pool",
    tag: "Landscape · Podium",
    text: "Poolside cabanas, stone walkways and landscaped courtyard — linked to plans and booking inquiries (concept).",
    focusPos: [-11, 5.8, 14.5],
    focusTarget: [-3.2, 1.6, 4.4],
  },
  {
    id: "tower",
    position: [-5.5, 10.2, 1.4],
    title: "Tower A residences",
    tag: "Architecture · Facade",
    text: "Recessed glazing, cantilevered balconies and bronze mullions — connected to unit inventory or CRM in production.",
    focusPos: [12, 12.5, 16],
    focusTarget: [-5.5, 9.5, -2.5],
  },
  {
    id: "arrival",
    position: [5.5, 2.7, 8.2],
    title: "Arrival canopy & lobby",
    tag: "Entrance · Conversion",
    text: "Double-height glazed lobby where the walkthrough hands over to a site-visit booking or brochure request.",
    focusPos: [13, 4.2, 16],
    focusTarget: [5.5, 2.2, 7.2],
  },
  {
    id: "crown",
    position: [-5.5, 14.8, -2.5],
    title: "Sky terrace & pergola",
    tag: "Rooftop · Horizon",
    text: "Architectural crown with shaded lounge pergola and evening uplighting (concept demonstration).",
    focusPos: [13, 18.5, 13],
    focusTarget: [-5.5, 14.2, -2.5],
  },
];

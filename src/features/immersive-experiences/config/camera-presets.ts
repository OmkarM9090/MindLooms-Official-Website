export const CAM_WAYPOINTS: ReadonlyArray<[number, number, number]> = [
  [33, 18, 37],    // Act 01–02: Blueprint -> Aerial Arrival
  [16, 8.5, 26],   // Act 02: Approach along street
  [-3.5, 6.2, 17], // Act 03: Amenity deck & landscaped podium
  [19, 10.5, 14],  // Act 04: Facade & material transformation
  [3, 24, 36],     // Act 05: Signature architectural composition
];

export const CAM_TARGETS: ReadonlyArray<[number, number, number]> = [
  [0, 5.5, 0],
  [0, 4.8, 2],
  [-3.2, 2.0, 4.4],
  [0, 6.5, -1.5],
  [0, 4.5, 0],
];

export type FloorBand = {
  id: string;
  label: string;
  levelRange: string;
  yStart: number;
  yEnd: number;
  summary: string;
  focusPos: [number, number, number];
  focusTarget: [number, number, number];
};

export const FLOOR_BANDS: FloorBand[] = [
  {
    id: "crown",
    label: "Sky Terrace & Crown",
    levelRange: "Levels 21–24",
    yStart: 12.4,
    yEnd: 14.8,
    summary: "Rooftop pergola, residents' sky lounge and panoramic terrace framing (concept).",
    focusPos: [15, 17, 15],
    focusTarget: [-5.5, 13.5, -2.5],
  },
  {
    id: "upper",
    label: "Upper Residences",
    levelRange: "Levels 12–20",
    yStart: 7.5,
    yEnd: 12.4,
    summary: "Corner-glass residences with cantilevered balconies and bronze mullions (concept).",
    focusPos: [14, 11.5, 16],
    focusTarget: [-5.5, 10, -2.5],
  },
  {
    id: "mid",
    label: "Mid-Rise Living",
    levelRange: "Levels 03–11",
    yStart: 2.6,
    yEnd: 7.5,
    summary: "Deep-set limestone bays overlooking the landscaped courtyard and pool (concept).",
    focusPos: [14, 6.5, 18],
    focusTarget: [0, 5.2, -2.5],
  },
  {
    id: "podium",
    label: "Podium & Arrival",
    levelRange: "Levels 01–02",
    yStart: 0.2,
    yEnd: 2.6,
    summary: "Double-height arrival lobby, reflecting pool deck and landscaped courtyard (concept).",
    focusPos: [13, 4.2, 16],
    focusTarget: [1.5, 1.8, 5.5],
  },
];

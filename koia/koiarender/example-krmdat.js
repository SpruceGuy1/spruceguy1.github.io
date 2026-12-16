export var testData = {
  "kr-type": "map",
  style: "standard",
  nodes: [
    { ref: 0, x: 0.5, y: 0.5 },
    { ref: 1, x: -0.5, y: 0.5 },
    { ref: 2, x: -0.5, y: -0.5 },
    { ref: 3, x: 0.5, y: -0.5 },
    { ref: 5, x: 0.5, y: -1 },
    { ref: 6, x: 0.4, y: -1.1 },
    { ref: 7, x: 0.6, y: -1.2 },
    { ref: 8, x: 0.5, y: -1.3 },
    { ref: 9, x: 0.7, y: -1.4 },
    { ref: 10, x: 0.9, y: -1.4 },
  ],
  ways: [
    {
      ref: 4,
      tags: {
        name: "Test St.",
        road: "street",
      },
      data: [0, 1, 2, 3],
    },
    {
      ref: 11,
      tags: {
        name: "Secondary Rd.",
        road: "secondary",
      },
      data: [5, 6, 7, 8, 9, 10],
    },
  ],
  areas: [
    {
      ref: 12,
      tags: {
        type: "park",
        name: "Test Park",
      },
      data: [2, 3, 5, 6],
    },
  ],
};
export var allPossible = {
  "kr-type": "map",
  style: "standard",
  nodes: [
    { ref: 0, x: 0, y: 0 },
    { ref: 1, x: 0, y: 1 },
    { ref: 2, x: 0, y: 2 },
    { ref: 3, x: 0, y: 3 },
    { ref: 4, x: 0, y: 4, tags: { type: "city-center" } },
    { ref: 5, x: 1, y: 0 },
    { ref: 6, x: 1, y: 1 },
    { ref: 7, x: 1, y: 2 },
    { ref: 8, x: 1, y: 3 },
    { ref: 9, x: 1, y: 4 },
    { ref: 10, x: 2, y: 0 },
    { ref: 11, x: 2, y: 1 },
    { ref: 12, x: 1.5, y: 2 },
    { ref: 13, x: 1.5, y: 3 },
    { ref: 14, x: 2, y: 4, tags: { type: "restaurant" } },
    { ref: 15, x: 3, y: 0 },
    { ref: 16, x: 3, y: 1 },
    { ref: 17, x: 3, y: 2 },
    { ref: 18, x: 3, y: 3 },
    { ref: 19, x: 3, y: 4 },
    { ref: 20, x: 4, y: 0 },
    { ref: 21, x: 4, y: 1 },
    { ref: 22, x: 4, y: 2 },
    { ref: 23, x: 4, y: 3 },
    { ref: 24, x: 4, y: 4 },
  ],
  ways: [
    {
      ref: 25,
      tags: {
        name: "Motorway",
        road: "motorway",
      },
      data: [10, 10, 10, 11, 12, 13, 14],
    },
    {
      ref: 26,
      tags: {
        name: "Primary Rd.",
        road: "primary",
      },
      data: [2, 7, 12, 17, 22],
    },
    {
      ref: 27,
      tags: {
        name: "Secondary Rd.",
        road: "secondary",
      },
      data: [6, 7, 8, 9, 14, 19, 18, 17, 16, 15],
    },
    {
      ref: 28,
      tags: {
        name: "Tertiary Rd.",
        road: "tertiary",
      },
      data: [11, 16, 21],
    },
    {
      ref: 29,
      tags: {
        name: "Residential Rd.",
        road: "residential",
      },
      data: [1, 6, 11],
    },
  ],
  areas: [
    {
      ref: 30,
      tags: {
        type: "park",
        name: "Test Park",
      },
      data: [0, 1, 6, 5],
    },
    {
      ref: 31,
      tags: {
        type: "water",
        name: "Test Lake",
      },
      data: [2, 3, 8, 7],
    },
    {
      ref: 32,
      tags: {
        type: "forest",
        name: "Test Forest",
      },
      data: [12, 13, 18, 17],
    },
    {
      ref: 33,
      tags: {
        type: "mountains",
        name: "Test Mountains",
      },
      data: [1, 2, 7, 6],
    },
  ],
};

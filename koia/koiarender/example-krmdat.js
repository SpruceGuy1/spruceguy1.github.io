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

export var testData = {
  "kr-type": "map",
  style: "standard",
  nodes: [
    { ref: 0, x: 5, y: 5 },
    { ref: 1, x: -5, y: 5 },
    { ref: 2, x: -5, y: -5 },
    { ref: 3, x: 5, y: -5 },
    { ref: 5, x: 5, y: -10 },
    { ref: 6, x: 4, y: -11 },
    { ref: 7, x: 6, y: -12 },
    { ref: 8, x: 5, y: -13 },
    { ref: 9, x: 7, y: -14 },
    { ref: 10, x: 9, y: -14 },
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
export var newfeatures = {
  "kr-type": "map",
  style: "standard",
  nodes: [
    { ref: 0, x: 0, y: 0 },
    { ref: 1, x: 0, y: 1 },
    { ref: 2, x: 0, y: 2 },
    { ref: 3, x: 0, y: 3 },
    { ref: 4, x: 0.1, y: 4 },
    { ref: 5, x: 0.1, y: 5 },
    { ref: 6, x: 0.1, y: 6 },
    { ref: 7, x: 0.2, y: 7 },
    { ref: 8, x: 0.2, y: 8 },
    { ref: 9, x: 0.3, y: 9 },
    { ref: 10, x: 0.3, y: 10 },
    { ref: 11, x: 0.3, y: 11 },
    { ref: 12, x: 0.4, y: 12 },
    { ref: 13, x: 0.4, y: 13 },
    { ref: 14, x: 0.4, y: 14 },
    { ref: 15, x: 0.4, y: 15 },

    { ref: 31, x: 3.3, y: 10 },
    { ref: 17, x: 10.3, y: 10 },
    { ref: 18, x: 10.3, y: 3 },
    { ref: 19, x: 3.3, y: 3 },
    { ref: 20, x: 3.4, y: 4 },
    { ref: 21, x: 3.6, y: 5 },
    { ref: 22, x: 3.9, y: 6, tags: { type: "ferry" } },
    { ref: 23, x: 4.3, y: 7 },
    { ref: 24, x: 3.8, y: 8 },
    { ref: 25, x: 3.5, y: 9 },
    { ref: 29, x: 10.3, y: 5.4, tags: { type: "ferry" } },
  ],
  ways: [
    {
      ref: 16,
      tags: {
        name: "Motorway",
        road: "motorway",
      },
      data: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      ref: 28,
      tags: {
        name: "Ferry Road",
        road: "primary",
      },
      data: [6, 22],
    },
    {
      ref: 30,
      tags: {
        name: "Cross-Sea Ferry",
        road: "ferry",
      },
      data: [22, 29],
    },
  ],
  areas: [
    {
      ref: 26,
      tags: {
        type: "water",
        name: "The Great Sea",
      },
      data: [31, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    },
  ],
};
export var nyc = {
  "kr-type": "map",
  style: "standard",
  nodes: [
    { ref: 0, x: 0, y: 0 }, // Columbus Circle-CPW
    { ref: 1, x: 0, y: 0.2 }, // 61st Street-CPW
    { ref: 3, x: -0.5, y: 0.2 }, // 61st Street-Columbus Avenue
    { ref: 4, x: -0.2, y: 0.2 }, // Broadway-61st Street
    { ref: 6, x: 0, y: 0.4 }, // CPW-62nd Street
    { ref: 7, x: -0.1, y: 0 }, // Broadway-60th Street
    { ref: 8, x: -0.1, y: -0.1 }, // Columbus Circle-Broadway (North)
    { ref: 11, x: -0.5, y: 0 }, // 60th-Columbus Ave
    { ref: 15, x: 0.1, y: -0.2 }, // CPS-Columbus Circle
    { ref: 16, x: 1.5, y: -0.2 }, // Grand Army Plaza
    { ref: 17, x: 1.5, y: 9.9 }, // Duke Ellington Circle-5th Ave (South)
    { ref: 18, x: 1.4, y: 10 }, //Duke Ellington Circle-W 110 St
    { ref: 19, x: 0.1, y: 10 }, //Frederick Douglass Circle-110 St (East)
    { ref: 20, x: 0, y: 9.9 }, //Frederick Douglass Circle-CPW
    { ref: 21, x: -0.5, y: 0.4 }, // Columbus Ave-62nd St.
    { ref: 23, x: -0.25, y: 0.4 }, // Broadway-62 St.
  ],
  ways: [
    {
      ref: 2,
      tags: { name: "Central Park West", road: "secondary" },
      data: [0, 1, 6],
    },
    {
      ref: 5,
      tags: { name: "West 61st Street", road: "residential" },
      data: [4, 3, 1],
    },
    {
      ref: 9,
      tags: { name: "Broadway", road: "primary" },
      data: [23, 4, 7, 8],
    },
    {
      ref: 10,
      tags: { name: "Columbus Circle", road: "primary" },
      data: [0, 8],
    },
    {
      ref: 12,
      tags: { name: "Columbus Ave", road: "tertiary" },
      data: [21, 3, 11],
    },
    {
      ref: 13,
      tags: { name: "W 60 St.", road: "residential" },
      data: [7, 11],
    },
    {
      ref: 22,
      tags: { name: "W 62 St.", road: "residential" },
      data: [21, 23, 6],
    },
  ],
  areas: [
    {
      ref: 14,
      tags: { name: "Central Park", type: "park" },
      data: [6, 1, 0, 15, 16, 17, 18, 19, 20],
    },
  ],
};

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
    { ref: 25, x: 0, y: -0.3 }, // Columbus Circle/8th Ave
    { ref: 26, x: -0.1, y: -0.2 }, // Columbus Circle smoothness
    { ref: 27, x: 0.1, y: -0.1 }, // Columbus Circle smoothness
    { ref: 28, x: 0.5, y: -0.2 }, // CPS-7th
    { ref: 29, x: 1, y: -0.2 }, // CPS-6th
    { ref: 31, x: 0, y: -0.4 }, // 58th Street-8th Avenue
    { ref: 32, x: 0.5, y: -0.4 }, // 58th Street-7th Avenue
    { ref: 36, x: -0.5, y: -0.2 }, // 59th Street-9th Avenue
    { ref: 39, x: -0.5, y: -0.4 }, // 58th Street-9th Avenue
    { ref: 40, x: -0.5, y: 0.6 }, // 63rd Street-Columbus Avenue
    { ref: 41, x: 0, y: 0.6 }, // 63rd Street-CPW
    { ref: 43, x: -0.3, y: 0.6 }, // 63rd Street-Bway
    { ref: 44, x: -1, y: -0.2 }, // 59th-Amsterdam
    { ref: 45, x: -1, y: 0 }, // 60th-Amsterdam
    { ref: 46, x: -1, y: 0.2 }, // 61st-Amsterdam
    { ref: 47, x: -1, y: 0.4 }, // 62nd-Amsterdam
    { ref: 48, x: -1, y: 0.6 }, // 63rd-Amsterdam
    { ref: 51, x: -1.5, y: -0.2 }, // 59th-West End
    { ref: 52, x: -0.4, y: 0.8 }, // 64th-Broadway
    { ref: 53, x: -0.5, y: 1 }, //65th-Columbus-Bway
    { ref: 54, x: -0.5, y: 0.8 }, // 64th-Columbus
    { ref: 55, x: 0, y: 0.8 }, // 64th-CPW
    { ref: 56, x: 0, y: 1 }, // 65th-CPW
    { ref: 59, x: -1, y: 0.8 }, // 64th-Amsterdam
    { ref: 60, x: -1, y: 1 }, // 65th-Amsterdam
    { ref: 61, x: 0, y: 1.2 }, // 66th-CPW
    { ref: 62, x: 0, y: 1.4 }, // 67-CPW
    { ref: 63, x: 0, y: 1.6 }, // 68-CPW
    { ref: 64, x: 0, y: 1.8 }, // 69-CPW
    { ref: 65, x: 0, y: 2 }, // 70-CPW
    { ref: 66, x: 0, y: 2.2 }, // 71-CPW
    { ref: 67, x: 0, y: 2.4 }, // 72-CPW
    { ref: 68, x: 0, y: 2.6 }, // 73-CPW
    { ref: 69, x: 0, y: 2.8 }, // 74-CPW
    { ref: 70, x: 0, y: 3 }, // 75-CPW
    { ref: 71, x: 0, y: 3.2 }, // 76-CPW
    { ref: 72, x: 0, y: 3.4 }, // 77-CPW
    { ref: 73, x: 0, y: 4.2 }, // 81-CPW
    { ref: 74, x: 0, y: 4.4 }, // 82-CPW
    { ref: 75, x: 0, y: 4.6 }, // 83-CPW
    { ref: 76, x: 0, y: 4.8 }, // 84-CPW
    { ref: 77, x: 0, y: 5 }, // 85-CPW
    { ref: 78, x: 0, y: 5.2 }, // 86-CPW
    { ref: 79, x: 0, y: 5.4 }, // 87-CPW
    { ref: 80, x: 0, y: 5.6 }, // 88-CPW
    { ref: 81, x: 0, y: 5.8 }, // 89-CPW
    { ref: 82, x: 0, y: 6 }, // 90-CPW
    { ref: 83, x: 0, y: 6.2 }, // 91-CPW
    { ref: 84, x: 0, y: 6.4 }, // 92-CPW
    { ref: 85, x: 0, y: 6.6 }, // 93-CPW
    { ref: 86, x: 0, y: 6.8 }, // 94-CPW
    { ref: 87, x: 0, y: 7 }, // 95-CPW
    { ref: 88, x: 0, y: 7.2 }, // 96-CPW
    { ref: 89, x: 0, y: 7.4 }, // 97-CPW
    { ref: 90, x: 0, y: 7.6 }, // 98-CPW
    { ref: 91, x: 0, y: 7.8 }, // 99-CPW
    { ref: 92, x: 0, y: 7.95 }, // 100-CPW // -.05
    { ref: 93, x: 0, y: 8.2 }, // 101-CPW
    { ref: 94, x: 0, y: 8.4 }, // 102-CPW
    { ref: 95, x: 0, y: 8.6 }, // 103-CPW
    { ref: 96, x: 0, y: 8.8 }, // 104-CPW
    { ref: 97, x: 0, y: 9 }, // 105-CPW
    { ref: 98, x: 0, y: 9.2 }, // 106-CPW
    { ref: 99, x: 0, y: 9.4 }, // 107-CPW
    { ref: 100, x: 0, y: 9.6 }, // 108-CPW
    { ref: 101, x: 0, y: 9.8 }, // 109-CPW
    { ref: 102, x: -0.5, y: 3.4 }, // 77-Columbus
    { ref: 103, x: -0.5, y: 4.2 }, // 81-Columbus
    { ref: 105, x: -0.25, y: 3.8, tags: { type: "museum" } }, // AMNH
    { ref: 106, x: -1.5, y: -0.2 }, //59th-11th
    { ref: 107, x: -1.7, y: -0.2 }, //59th-S. Freedom
    { ref: 108, x: -2, y: -0.2 }, //59th-12th
        { ref: 109, x: -1.5, y: 0}, //60th-11th
    //{ref:54, x:-0.5, y:0.8}, // 64th-Columbus
    //61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,89,90,91,92,93,94,95,96,97,98,99,100,101
  ],
  ways: [
    {
      ref: 2,
      tags: { name: "Central Park West", road: "secondary" },
      data: [
        0, 1, 6, 41, 55, 56, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73,
        74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 89, 90, 91, 92, 93,
        94, 95, 96, 97, 98, 99, 100, 101, 20,
      ],
    },
    {
      ref: 5,
      tags: { name: "West 61st Street", road: "residential" },
      data: [46, 4, 3, 1],
    },
    {
      ref: 9,
      tags: { name: "Broadway", road: "primary" },
      data: [53, 52, 43, 23, 4, 7, 8],
    },
    {
      ref: 10,
      tags: { name: "Columbus Circle", road: "primary" },
      data: [0, 8, 26, 25, 15, 27, 0],
    },
    {
      ref: 12,
      tags: { name: "Columbus Ave", road: "tertiary" },
      data: [103, 102, 53, 54, 40, 21, 3, 11, 36],
    },
    {
      ref: 13,
      tags: { name: "W 60 St.", road: "residential" },
      data: [7, 11, 45, 109],
    },
    {
      ref: 22,
      tags: { name: "W 62 St.", road: "residential" },
      data: [47, 21, 23, 6],
    },
    {
      ref: 30,
      tags: { name: "Central Park S.", road: "secondary" },
      data: [15, 28, 29, 16],
    },
    {
      ref: 33,
      tags: { name: "8th Avenue", road: "secondary" },
      data: [31, 25],
    },
    {
      ref: 34,
      tags: { name: "W 58 St.", road: "residential" },
      data: [39, 31, 32],
    },
    {
      ref: 35,
      tags: { name: "7th Ave.", road: "tertiary" },
      data: [28, 32],
    },
    {
      ref: 37,
      tags: { name: "9th Ave.", road: "tertiary" },
      data: [36, 39],
    },
    {
      ref: 38,
      tags: { name: "W 57 St.", road: "primary" },
    },
    {
      ref: 42,
      tags: { name: "W 63 St.", road: "residential" },
      data: [41, 43, 40, 48],
    },
    {
      ref: 49,
      tags: { name: "Amsterdam Ave", road: "tertiary" },
      data: [44, 45, 46, 47, 48, 59, 60],
    },
    {
      ref: 50,
      tags: { name: "W 59 St.", road: "tertiary" },
      data: [36, 44, 51, 106, 107, 108],
    },
    {
      ref: 57,
      tags: { name: "W 64 St.", road: "residential" },
      data: [59, 54, 52, 55],
    },
    {
      ref: 58,
      tags: { name: "W 65 St.", road: "tertiary" },
      data: [53, 56, 60],
    },
  ],
  areas: [
    {
      ref: 14,
      tags: { name: "Central Park", type: "park" },
      data: [
        56, 55, 41, 6, 1, 0, 27, 15, 28, 29, 16, 17, 18, 19, 20, 61, 62, 63, 64,
        65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82,
        83, 84, 85, 86, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101,
      ],
    },
    {
      ref: 104,
      tags: { name: "T. Roosevelt Park", type: "park" },
      data: [72, 73, 103, 102],
    },
  ],
};
console.log(106);

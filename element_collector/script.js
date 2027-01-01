class Element {
  constructor(symbol, isotopes, rad, hl, product, reactions, ions, fusion, id) {
    this.symbol = symbol;
    this.isotopes = isotopes;
    this.rad = rad;
    this.hl = hl;
    this.product = product;
    this.id = id;
    this.ions = ions;
    this.reactions = reactions;
    this.fusion = fusion;
  }
  reactWith(reactants) {
    for (let i in reactants) {
      for (let j of this.reactions) {
        for (let k of j.reactants) {
          if (reactants[i].id == k.id) {
            return j.product;
          }
        }
      }
    }
  }
}

class Isotope extends Element {
  constructor(
    symbol,
    isotopes,
    rad,
    hl,
    product,
    reactions,
    ions,
    fusion,
    id,
    neutrons,
  ) {
    super(symbol, isotopes, rad, hl, product, reactions, ions, fusion, id);
    console.log(hl);
    this.neutrons = neutrons;
  }
}
class Ion extends Element {
  constructor(
    symbol,
    isotopes,
    rad,
    hl,
    product,
    reactions,
    ions,
    fusion,
    id,
    charge,
  ) {
    super(symbol, isotopes, rad, hl, product, reactions, ions, fusion, id);
    this.charge = charge;
  }
}
var chem = {
  molecules: {
    H2: {
      //not ready
    },
    BeO: {
      common_name: "Bromellite",
    },
  },
  ions: {},
  sub: {},
};
Object.assign(chem, {
  h_1: new Element(
    "1H",
    ["selfisotope", chem.h_2, chem.h_3],
    false,
    Infinity,
    undefined,
    [
      // reactions with plain hydrogen atom
      { reactants: [{ id: "h" }, { id: "h" }], product: [chem.molecules.H2] },
    ],
    { "1n": chem.ions.Hn, "1p": chem.sub.proton },
    {
      input: ["selfisotope", "selfisotope"],
      output: [chem.sub.elec_neut, chem.h_2],
    },
    "h",
  ),
  h_2: new Isotope(
    "2H",
    null,
    false,
    Infinity,
    undefined,
    [/* later */],
    { "1n": chem.ions.deuteride, "1p": chem.ions.deuterium },
    { input: ["selfisotope", chem.h_1], output: [chem.sub.gamma, chem.he_3] },
    "2h",
    1,
  ),
  he_3: new Isotope(
    "3He",
    null,
    false,
    Infinity,
    undefined,
    [],
    { "1p": chem.ions.he3P },
    {
      input: ["selfisotope", "selfisotope"],
      output: [chem.sub.proton, chem.he_4],
    },
    "3he",
    1,
  ),
  he_4: new Element(
    "4He",
    [chem.he_3, chem.he_4],
    false,
    Infinity,
    undefined,
    [],
    { "1p": chem.ions.he4P, "2p": chem.alpha },
    {},
    "4he",
  ),
});
chem.h_3 = new Isotope(
  "3H",
  null,
  true,
  388523520,
  //1, // setting to 1sec for test
  [chem.he_3, chem.sub.elec, chem.sub.elec_neut, "TEST"],
  [],
  {},
  {},
  "3h",
  2,
);
chem.be_8 = new Isotope(
  "8Be",
  [],
  true,
  8.19 * 10 ** -17,
  [chem.he_4, chem.he_4],
  [],
  {},
  {
    input: ["selfisotope", chem.he_4],
    output: chem.c_12,
  },
);
chem.be_9 = new Element(
  "9Be",
  [chem.be_8, "selfisotope"],
  false,
  Infinity,
  undefined,
  [{ reactants: ["selfisotope", chem.o_16], product: chem.molecules.BeO }],
);
export { Element, Isotope, Ion, chem };

/* example reactant for Element.reactWith() method:
    let reactants = [
        chem.sodium.ions("1p"),
]
        console.log(chem.chlorine.ions("1n").reactWith(reactants)[0].common_name)
        Expected output: "table salt"
*/
// test:
var OxygenTest = new Element("O", [/* test */], false, Infinity, undefined, [
  { reactants: [{ id: "test" }], product: ["Success"] },
]);
console.log(OxygenTest.reactWith([{ id: "test" }])[0]);

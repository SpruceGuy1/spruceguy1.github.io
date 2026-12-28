class Element{
    constructor(symbol, isotopes, rad, hl, product, reactions, ions, fusion){
        this.symbol = symbol
        this.isotopes = isotopes
        this.rad = rad
        this.hl = hl
        this.product = product
        this.ions = ions
        this.reactions = reactions
        this.fusion = fusion
    }
    reactWith(reactants){
        for(let i in reactants){
            for(let j of this.reactions){
                for(let k of j.reactants){
                    if(reactants[i].id == k.id){
                        return j.product
                    }
                }
            }
        }
    }

}

class Isotope extends Element{
    constructor(symbol, rad, hl, product, reactions, ions, fusion, neutrons){
        super(symbol, [this], rad, hl, product, reactions, ions, fusion)
        this.neutrons = neutrons
    }
}
class Ion extends Element{
    constructor(symbol, rad, hl, product, reactions, ions, fusion, charge){
        super(symbol, [this], rad, hl, product, reactions, ions, fusion)
        this.charge = charge
    }
}
/* example reactant for Element.reactWith() method:
    let reactants = [
        chem.sodium.ions("1p"),
]
        console.log(chem.chlorine.ions("1n").reactWith(reactants).common_name)
        Expected output: "table salt"
*/
// test:
var OxygenTest = new Element("O", [/* test */], false, Infinity, undefined, [
    {reactants: [{id:"test"}], product: ["Success"]}
])
console.log(OxygenTest.reactWith([{id:"test"}])[0])

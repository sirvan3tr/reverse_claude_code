var XdQ = U((lAG, JdQ) => {
    var GI8 = {
            pronoun: "it",
            is: "is",
            was: "was",
            this: "this"
        },
        ZI8 = {
            pronoun: "they",
            is: "are",
            was: "were",
            this: "these"
        };
    JdQ.exports = class {
        constructor(Q, B) {
            this.singular = Q, this.plural = B
        }
        pluralize(Q) {
            let B = Q === 1,
                G = B ? GI8 : ZI8,
                Z = B ? this.singular : this.plural;
            return {
                ...G,
                count: Q,
                noun: Z
            }
        }
    }
});

var Rb2 = U((ScZ, Mb2) => {
    Mb2.exports = class extends Array {
        constructor(Q) {
            super(Q && Q.length || 0);
            if (Q)
                for (var B in Q) this[B] = Q[B]
        }
        item(Q) {
            return this[Q] || null
        }
    }
});

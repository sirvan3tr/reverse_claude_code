var eV9 = O(() => {
    dD1 = class dD1 extends Map {
        first;
        last;
        constructor(A) {
            let Q = [],
                B, G, Z, Y = 0;
            for (let J of A) {
                let X = {
                    ...J,
                    previous: Z,
                    next: void 0,
                    index: Y
                };
                if (Z) Z.next = X;
                B ||= X, G = X, Q.push([J.value, X]), Y++, Z = X
            }
            super(Q);
            this.first = B, this.last = G
        }
    }
});

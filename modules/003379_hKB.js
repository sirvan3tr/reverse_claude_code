var hKB = O(() => {
    UeA = class UeA extends Map {
        first;
        last;
        constructor(A) {
            let Q = [],
                B, G, Z, Y = 0;
            for (let J of A) {
                let X = {
                    label: J.label,
                    value: J.value,
                    description: J.description,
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

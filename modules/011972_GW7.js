function GW7() {
    let A = rO2();
    if (A) vT0(A, (B, G) => {
        let Z = A?.createCounter(B, G);
        return {
            add(Y, J = {}) {
                let I = {
                    ...cVA(),
                    ...J
                };
                Z?.add(Y, I)
            }
        }
    })
}

var $A9 = O(() => {
    e2();
    w2();
    Z4A();
    zA9 = l(JA(), 1), uw0 = W0(async (A, Q) => {
        if (!A.isBypassPermissionsModeAvailable) return;
        if (!await mw0()) return;
        Q((G) => {
            return {
                ...G,
                toolPermissionContext: nkA(G.toolPermissionContext)
            }
        })
    })
});


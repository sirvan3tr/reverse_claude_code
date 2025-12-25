var A$A = U((dIQ) => {
    Object.defineProperty(dIQ, "__esModule", {
        value: !0
    });
    dIQ._getStorageKey = dIQ._getUserStorageKey = void 0;
    var uIQ = B7A();

    function mIQ(A, Q, B) {
        var G;
        if (B) return B(A, Q);
        let Z = Q && Q.customIDs ? Q.customIDs : {},
            Y = [`uid:${(G=Q===null||Q===void 0?void 0:Q.userID)!==null&&G!==void 0?G:""}`, `cids:${Object.keys(Z).sort((J,X)=>J.localeCompare(X)).map((J)=>`${J}-${Z[J]}`).join(",")}`, `k:${A}`];
        return (0, uIQ._DJB2)(Y.join("|"))
    }
    dIQ._getUserStorageKey = mIQ;

    function Gy4(A, Q, B) {
        if (Q) return mIQ(A, Q, B);
        return (0, uIQ._DJB2)(`k:${A}`)
    }
    dIQ._getStorageKey = Gy4
});

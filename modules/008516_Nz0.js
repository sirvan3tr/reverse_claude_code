var Nz0 = U((scZ, Rf2) => {
    var rcZ = Rf2.exports = {
        nextSkippingChildren: qc5,
        nextAncestorSibling: qz0,
        next: Nc5,
        previous: Lc5,
        deepLastChild: Mf2
    };

    function qc5(A, Q) {
        if (A === Q) return null;
        if (A.nextSibling !== null) return A.nextSibling;
        return qz0(A, Q)
    }

    function qz0(A, Q) {
        for (A = A.parentNode; A !== null; A = A.parentNode) {
            if (A === Q) return null;
            if (A.nextSibling !== null) return A.nextSibling
        }
        return null
    }

    function Nc5(A, Q) {
        var B = A.firstChild;
        if (B !== null) return B;
        if (A === Q) return null;
        if (B = A.nextSibling, B !== null) return B;
        return qz0(A, Q)
    }

    function Mf2(A) {
        while (A.lastChild) A = A.lastChild;
        return A
    }

    function Lc5(A, Q) {
        var B = A.previousSibling;
        if (B !== null) return Mf2(B);
        if (B = A.parentNode, B === Q) return null;
        return B
    }
});

var Nn2 = U((wn2) => {
    Object.defineProperty(wn2, "__esModule", {
        value: !0
    });
    wn2.groupBy = void 0;
    var Un2 = XZ();

    function st5(A, Q) {
        var B = {};
        return A.forEach(function(G) {
            var Z, Y = void 0;
            if (typeof Q === "string") {
                var J = G[Q];
                Y = typeof J !== "string" ? JSON.stringify(J) : J
            } else if (Q instanceof Function) Y = Q(G);
            if (Y === void 0) return;
            B[Y] = Un2.__spreadArray(Un2.__spreadArray([], (Z = B[Y]) !== null && Z !== void 0 ? Z : [], !0), [G], !1)
        }), B
    }
    wn2.groupBy = st5
});

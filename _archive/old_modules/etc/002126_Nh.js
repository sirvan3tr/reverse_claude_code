var Nh = U((rM1) => {
    var oM1 = xVQ(),
        Cf4 = {
            step: "build",
            tags: ["RECURSION_DETECTION"],
            name: "recursionDetectionMiddleware",
            override: !0,
            priority: "low"
        },
        $f4 = (A) => ({
            applyToStack: (Q) => {
                Q.add(oM1.recursionDetectionMiddleware(), Cf4)
            }
        });
    rM1.getRecursionDetectionPlugin = $f4;
    Object.keys(oM1).forEach(function(A) {
        if (A !== "default" && !Object.prototype.hasOwnProperty.call(rM1, A)) Object.defineProperty(rM1, A, {
            enumerable: !0,
            get: function() {
                return oM1[A]
            }
        })
    })
});

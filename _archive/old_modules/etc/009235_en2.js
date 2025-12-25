var en2 = U((sn2) => {
    Object.defineProperty(sn2, "__esModule", {
        value: !0
    });
    sn2.tryCreateFormattedUrl = void 0;
    var $e5 = (A) => A.replace(/\/$/, ""),
        Ue5 = (A, Q) => {
            return $e5(new URL(Q || "", A).href)
        };
    sn2.tryCreateFormattedUrl = Ue5
});

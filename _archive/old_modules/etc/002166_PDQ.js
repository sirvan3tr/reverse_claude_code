var PDQ = U((TDQ) => {
    Object.defineProperty(TDQ, "__esModule", {
        value: !0
    });
    TDQ.splitStream = vm4;
    async function vm4(A) {
        if (typeof A.stream === "function") A = A.stream();
        return A.tee()
    }
});

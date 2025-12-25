var dG1 = U((nD2) => {
    Object.defineProperty(nD2, "__esModule", {
        value: !0
    });
    nD2.getErrorMessage = nE5;
    nD2.getErrorCode = aE5;

    function nE5(A) {
        if (A instanceof Error) return A.message;
        else return String(A)
    }

    function aE5(A) {
        if (typeof A === "object" && A !== null && "code" in A && typeof A.code === "number") return A.code;
        else return null
    }
});

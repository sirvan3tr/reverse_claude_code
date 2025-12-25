var Sm0 = U((KR7, B$1) => {
    var Pm0 = (A = {}) => {
        let Q = A.env || process.env;
        if ((A.platform || process.platform) !== "win32") return "PATH";
        return Object.keys(Q).reverse().find((G) => G.toUpperCase() === "PATH") || "Path"
    };
    B$1.exports = Pm0;
    B$1.exports.default = Pm0
});

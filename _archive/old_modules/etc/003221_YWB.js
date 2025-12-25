var YWB = U((GJG, ZWB) => {
    var Ft8 = /[|\\{}()[\]^$+*?.-]/g;
    ZWB.exports = (A) => {
        if (typeof A !== "string") throw TypeError("Expected a string");
        return A.replace(Ft8, "\\$&")
    }
});

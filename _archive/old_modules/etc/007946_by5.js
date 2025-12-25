var by5 = (A) => {
    if ("type" in A && A.type === "string") return !1;
    return "allOf" in A
};

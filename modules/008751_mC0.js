function mC0(A) {
    if ("oneOf" in A) return A.oneOf.map((Q) => Q.title);
    if ("enum" in A) return ("enumNames" in A ? A.enumNames : void 0) ?? A.enum;
    return []
}


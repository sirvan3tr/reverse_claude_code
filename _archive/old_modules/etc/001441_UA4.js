function UA4(A) {
    if (A.global.forcedVariations && A.user.forcedVariations) return {
        ...A.global.forcedVariations,
        ...A.user.forcedVariations
    };
    else if (A.global.forcedVariations) return A.global.forcedVariations;
    else if (A.user.forcedVariations) return A.user.forcedVariations;
    else return {}
}

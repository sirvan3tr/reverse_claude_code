function gZ(A) {
    if (!D6A()) return !1;
    if (TM0(A, !1), $fA.has(A)) ND1(A);
    else CfA.add(A);
    let Q = b1(),
        B = Q.cachedGrowthBookFeatures?.[A];
    if (B !== void 0) return Boolean(B);
    return Q.cachedStatsigGates?.[A] ?? !1
}


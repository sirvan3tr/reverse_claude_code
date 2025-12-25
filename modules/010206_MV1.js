function MV1(A) {
    if (!A) return null;
    let Q = VB7(A);
    if (!Q.isDeprecated) return null;
    return `⚠ ${Q.modelName} will be retired on ${Q.retirementDate}. Consider switching to a newer model.`
}

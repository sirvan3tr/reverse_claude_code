function cvB(A) {
    if (!(A instanceof Error)) return new GRA(LB1);
    if (A.name === "QuotaExceededError" || A.name === "NS_ERROR_DOM_QUOTA_REACHED" || A.message.includes("exceeded the quota")) return new GRA(de1);
    else return new GRA(A.name, A.message)
}

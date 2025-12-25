function Qx5(A) {
    if (A === null) return eP("Session resumed", "suggestion");
    let Q = A instanceof DV ? A.formattedMessage : A.message;
    return eP(`Session resumed without branch: ${Q}`, "warning")
}


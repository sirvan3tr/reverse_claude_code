function $D1(A) {
    let Q = b1();
    if (Q.customApiKeyResponses?.approved?.includes(A)) return "approved";
    if (Q.customApiKeyResponses?.rejected?.includes(A)) return "rejected";
    return "new"
}


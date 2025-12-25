function e89() {
    let A = JsA();
    if (!A) return [];
    let Q = [];
    if (A.subscription) Q.push({
        label: "Login method",
        value: `${A.subscription} Account`
    });
    if (A.tokenSource) Q.push({
        label: "Auth token",
        value: A.tokenSource
    });
    if (A.apiKeySource) Q.push({
        label: "API key",
        value: A.apiKeySource
    });
    if (A.organization) Q.push({
        label: "Organization",
        value: A.organization
    });
    if (A.email) Q.push({
        label: "Email",
        value: A.email
    });
    return Q
}


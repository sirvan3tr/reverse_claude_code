function pBA(A, Q) {
    let B = JSON.stringify({
            type: Q.type,
            url: Q.url,
            headers: Q.headers || {}
        }),
        G = je3("sha256").update(B).digest("hex").substring(0, 16);
    return `${A}|${G}`
}

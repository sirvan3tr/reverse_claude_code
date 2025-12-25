function Jt3(A) {
    let Q;
    try {
        Q = new URL(A)
    } catch (B) {
        throw Error(`Invalid URL format: ${A}`)
    }
    if (Q.protocol !== "http:" && Q.protocol !== "https:") throw Error(`Invalid URL protocol: must use http:// or https://, got ${Q.protocol}`)
}

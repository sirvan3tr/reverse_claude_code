async function Rr3(A) {
    let Q = await (await b30).subtle.digest("SHA-256", new TextEncoder().encode(A));
    return btoa(String.fromCharCode(...new Uint8Array(Q))).replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "")
}

function Nr3() {
    let A = "document" in globalThis ? globalThis.document : void 0;
    return A && typeof A == "object" && "baseURI" in A && typeof A.baseURI == "string" ? A.baseURI : void 0
}

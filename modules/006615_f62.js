function f62(A, Q) {
    let B = iG0("md5").update(Q).digest("hex").substring(0, 8);
    return Wo(A, `${B}.metadata.json`)
}


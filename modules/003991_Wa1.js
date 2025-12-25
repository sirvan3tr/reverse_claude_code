async function Wa1(A) {
    let Q = [];
    if (typeof A === "string" || ArrayBuffer.isView(A) || A instanceof ArrayBuffer) Q.push(A);
    else if (kCB(A)) Q.push(A instanceof Blob ? A : await A.arrayBuffer());
    else if (Ia1(A))
        for await (let B of A) Q.push(...await Wa1(B));
    else {
        let B = A?.constructor?.name;
        throw Error(`Unexpected data type: ${typeof A}${B?`; constructor: ${B}`:""}${W83(A)}`)
    }
    return Q
}


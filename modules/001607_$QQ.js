var $QQ, uQ4 = async function*(A) {
    if (A.stream) yield* A.stream();
    else if (A.arrayBuffer) yield await A.arrayBuffer();
    else if (A[$QQ]) yield* A[$QQ]();
    else yield A
}, RmA;

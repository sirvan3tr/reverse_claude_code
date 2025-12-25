function GkB(A) {
    let G = new B8(A).getUrlComponents().PathSegments.slice(-1)[0]?.toLowerCase();
    switch (G) {
        case Zw.COMMON:
        case Zw.ORGANIZATIONS:
        case Zw.CONSUMERS:
            return;
        default:
            return G
    }
}


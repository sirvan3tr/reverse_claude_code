function me9(A, Q, B) {
    try {
        let G = Q.replace(/[*.+?^${}()|[\]\\]/g, "\\$&").replace(/_____/g, ".*");
        if (B) G = "\\/?" + G.replace(/(^\/|\/$)/g, "") + "\\/?";
        return new RegExp("^" + G + "$", "i").test(A)
    } catch (G) {
        return !1
    }
}


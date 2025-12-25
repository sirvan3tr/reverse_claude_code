var nHQ = U((Vu4) => {
    var iHQ = (A) => encodeURIComponent(A).replace(/[!'()*]/g, Wu4),
        Wu4 = (A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`,
        Ku4 = (A) => A.split("/").map(iHQ).join("/");
    Vu4.escapeUri = iHQ;
    Vu4.escapeUriPath = Ku4
});

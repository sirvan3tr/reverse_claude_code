var HDQ = U((Gm4) => {
    var VDQ = (A) => encodeURIComponent(A).replace(/[!'()*]/g, Qm4),
        Qm4 = (A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`,
        Bm4 = (A) => A.split("/").map(VDQ).join("/");
    Gm4.escapeUri = VDQ;
    Gm4.escapeUriPath = Bm4
});

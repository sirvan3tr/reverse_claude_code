var yxQ = U((Ma6) => {
    var xxQ = (A) => encodeURIComponent(A).replace(/[!'()*]/g, La6),
        La6 = (A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`,
        Oa6 = (A) => A.split("/").map(xxQ).join("/");
    Ma6.escapeUri = xxQ;
    Ma6.escapeUriPath = Oa6
});

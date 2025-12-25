var mxQ = U((sa6) => {
    var uxQ = (A) => encodeURIComponent(A).replace(/[!'()*]/g, oa6),
        oa6 = (A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`,
        ra6 = (A) => A.split("/").map(uxQ).join("/");
    sa6.escapeUri = uxQ;
    sa6.escapeUriPath = ra6
});

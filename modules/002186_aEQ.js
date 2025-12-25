var aEQ = U((nn4) => {
    var nEQ = (A) => encodeURIComponent(A).replace(/[!'()*]/g, ln4),
        ln4 = (A) => `%${A.charCodeAt(0).toString(16).toUpperCase()}`,
        in4 = (A) => A.split("/").map(nEQ).join("/");
    nn4.escapeUri = nEQ;
    nn4.escapeUriPath = in4
});

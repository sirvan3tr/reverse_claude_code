function OA5(A, Q) {
    if (A.source !== Q.source) return !1;
    switch (A.source) {
        case "url":
            return A.url === Q.url;
        case "github":
            return A.repo === Q.repo && (A.ref || void 0) === (Q.ref || void 0) && (A.path || void 0) === (Q.path || void 0);
        case "git":
            return A.url === Q.url && (A.ref || void 0) === (Q.ref || void 0) && (A.path || void 0) === (Q.path || void 0);
        case "npm":
            return A.package === Q.package;
        case "file":
            return A.path === Q.path;
        case "directory":
            return A.path === Q.path;
        default:
            return !1
    }
}


function MA5(A, Q) {
    if (A.source === Q.source) switch (A.source) {
        case "github": {
            let B = Q;
            if (A.repo !== B.repo) return !1;
            return fa(B.ref, A.ref) && fa(B.path, A.path)
        }
        case "git": {
            let B = Q;
            if (A.url !== B.url) return !1;
            return fa(B.ref, A.ref) && fa(B.path, A.path)
        }
        case "url":
            return A.url === Q.url;
        case "npm":
            return A.package === Q.package;
        case "file":
            return A.path === Q.path;
        case "directory":
            return A.path === Q.path;
        default:
            return !1
    }
    if (A.source === "git" && Q.source === "github") {
        if (QQ2(A.url) === Q.repo) return fa(Q.ref, A.ref) && fa(Q.path, A.path)
    }
    if (A.source === "github" && Q.source === "git") {
        if (QQ2(Q.url) === A.repo) return fa(Q.ref, A.ref) && fa(Q.path, A.path)
    }
    return !1
}


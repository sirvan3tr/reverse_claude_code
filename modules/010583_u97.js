function u97(A, Q) {
    if (Q !== 0) return;
    if (A.match(/\bgit\s+commit\b/)) {
        if (n("tengu_git_operation", {
                operation: "commit"
            }), A.match(/--amend\b/)) n("tengu_git_operation", {
            operation: "commit_amend"
        });
        bT0()?.add(1), v9("git-commits")
    }
    if (A.match(/\bgh\s+pr\s+create\b/)) n("tengu_git_operation", {
        operation: "pr_create"
    }), lF1()?.add(1), v9("pr-creation");
    if (A.match(/\bglab\s+mr\s+create\b/)) n("tengu_git_operation", {
        operation: "pr_create"
    }), lF1()?.add(1), v9("pr-creation");
    if (A.match(/\bgit\s+(checkout|branch|switch)\b/)) v9("branch-management")
}


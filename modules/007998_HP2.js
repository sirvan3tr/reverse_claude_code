function HP2(A) {
    if (!A) return "Update";
    if (A.file_path?.startsWith(Hw())) return "Updated plan";
    if (A.old_string === "") return "Create";
    return "Update"
}


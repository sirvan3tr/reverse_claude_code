function PA5(A) {
    return A.source === "github" ? A.repo.replace("/", "-") : A.source === "npm" ? A.package.replace("@", "").replace("/", "-") : A.source === "file" ? GQ2(A.path).replace(".json", "") : A.source === "directory" ? GQ2(A.path) : "temp_" + Date.now()
}


function eLA(A) {
    switch (A.resultType) {
        case "emptyPath":
            return "Please provide a directory path.";
        case "pathNotFound":
            return `Path ${V1.bold(A.absolutePath)} was not found.`;
        case "notADirectory": {
            let Q = r97(A.absolutePath);
            return `${V1.bold(A.directoryPath)} is not a directory. Did you mean to add the parent directory ${V1.bold(Q)}?`
        }
        case "alreadyInWorkingDirectory":
            return `${V1.bold(A.directoryPath)} is already accessible within the existing working directory ${V1.bold(A.workingDir)}.`;
        case "success":
            return `Added ${V1.bold(A.absolutePath)} as a working directory.`
    }
}

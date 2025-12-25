function ZQ2(A) {
    if (A.code !== 0 && A.stderr) {
        if (A.stderr.includes("Permission denied (publickey)") || A.stderr.includes("Could not read from remote repository")) return {
            ...A,
            stderr: `SSH authentication failed while updating marketplace. Please ensure your SSH keys are configured.

Original error: ${A.stderr}`
        };
        if (A.stderr.includes("timed out") || A.stderr.includes("Could not resolve host")) return {
            ...A,
            stderr: `Network error while updating marketplace. Please check your internet connection.

Original error: ${A.stderr}`
        }
    }
    return A
}

function xfA(A, Q) {
    t(A instanceof Error ? A : Error(String(A))), console.error(`${G1.cross} Failed to ${Q}: ${A instanceof Error?A.message:String(A)}`), process.exit(1)
}

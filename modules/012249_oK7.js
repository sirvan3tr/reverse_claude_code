function oK7(A) {
    try {
        let Q = kFB(A);
        sT0(Q), XT()
    } catch (Q) {
        if (Q instanceof Error) t(Q);
        process.stderr.write(V1.red(`Error processing --setting-sources: ${Q instanceof Error?Q.message:String(Q)}
`)), process.exit(1)
    }
}


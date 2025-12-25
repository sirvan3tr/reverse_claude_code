var _k2 = O(() => {
    HQ();
    NY();
    hH();
    lY();
    Qq();
    NE();
    uX1();
    Nk2 = /[*?[\]{}]/;
    FE0 = {
        cd: (A) => A.length === 0 ? [DE0()] : [A.join(" ")],
        ls: (A) => {
            let Q = AZ(A);
            return Q.length > 0 ? Q : ["."]
        },
        find: (A) => {
            let Q = [],
                B = new Set(["-newer", "-anewer", "-cnewer", "-mnewer", "-samefile", "-path", "-wholename", "-ilname", "-lname", "-ipath", "-iwholename"]),
                G = /^-newer[acmBt][acmtB]$/,
                Z = !1;
            for (let Y = 0; Y < A.length; Y++) {
                let J = A[Y];
                if (!J) continue;
                if (J.startsWith("-")) {
                    if (["-H", "-L", "-P"].includes(J)) continue;
                    if (Z = !0, B.has(J) || G.test(J)) {
                        let X = A[Y + 1];
                        if (X) Q.push(X), Y++
                    }
                    continue
                }
                if (!Z) Q.push(J)
            }
            return Q.length > 0 ? Q : ["."]
        },
        mkdir: AZ,
        touch: AZ,
        rm: AZ,
        rmdir: AZ,
        mv: AZ,
        cp: AZ,
        cat: AZ,
        head: AZ,
        tail: AZ,
        sort: AZ,
        uniq: AZ,
        wc: AZ,
        cut: AZ,
        paste: AZ,
        column: AZ,
        file: AZ,
        stat: AZ,
        diff: AZ,
        awk: AZ,
        strings: AZ,
        hexdump: AZ,
        od: AZ,
        base64: AZ,
        nl: AZ,
        sha256sum: AZ,
        sha1sum: AZ,
        md5sum: AZ,
        tr: (A) => {
            let Q = A.some((G) => G === "-d" || G === "--delete" || G.startsWith("-") && G.includes("d"));
            return AZ(A).slice(Q ? 1 : 2)
        },
        grep: (A) => {
            let B = qk2(A, new Set(["-e", "--regexp", "-f", "--file", "--exclude", "--include", "--exclude-dir", "--include-dir", "-m", "--max-count", "-A", "--after-context", "-B", "--before-context", "-C", "--context"]));
            if (B.length === 0 && A.some((G) => ["-r", "-R", "--recursive"].includes(G))) return ["."];
            return B
        },
        rg: (A) => {
            return qk2(A, new Set(["-e", "--regexp", "-f", "--file", "-t", "--type", "-T", "--type-not", "-g", "--glob", "-m", "--max-count", "--max-depth", "-r", "--replace", "-A", "--after-context", "-B", "--before-context", "-C", "--context"]), ["."])
        },
        sed: (A) => {
            let Q = [],
                B = !1,
                G = !1;
            for (let Z = 0; Z < A.length; Z++) {
                if (B) {
                    B = !1;
                    continue
                }
                let Y = A[Z];
                if (!Y) continue;
                if (Y.startsWith("-")) {
                    if (["-f", "--file"].includes(Y)) {
                        let J = A[Z + 1];
                        if (J) Q.push(J), B = !0;
                        G = !0
                    } else if (["-e", "--expression"].includes(Y)) B = !0, G = !0;
                    else if (Y.includes("e") || Y.includes("f")) G = !0;
                    continue
                }
                if (!G) {
                    G = !0;
                    continue
                }
                Q.push(Y)
            }
            return Q
        },
        jq: (A) => {
            let Q = [],
                B = new Set(["-e", "--expression", "-f", "--from-file", "--arg", "--argjson", "--slurpfile", "--rawfile", "--args", "--jsonargs", "-L", "--library-path", "--indent", "--tab"]),
                G = !1;
            for (let Z = 0; Z < A.length; Z++) {
                let Y = A[Z];
                if (Y === void 0 || Y === null) continue;
                if (Y.startsWith("-")) {
                    let J = Y.split("=")[0];
                    if (J && ["-e", "--expression"].includes(J)) G = !0;
                    if (J && B.has(J) && !Y.includes("=")) Z++;
                    continue
                }
                if (!G) {
                    G = !0;
                    continue
                }
                Q.push(Y)
            }
            return Q
        },
        git: (A) => {
            if (A.length >= 1 && A[0] === "diff") {
                if (A.includes("--no-index")) return A.slice(1).filter((G) => !G?.startsWith("-")).slice(0, 2)
            }
            return []
        }
    }, Pm5 = Object.keys(FE0), Sm5 = {
        cd: "change directories to",
        ls: "list files in",
        find: "search files in",
        mkdir: "create directories in",
        touch: "create or modify files in",
        rm: "remove files from",
        rmdir: "remove directories from",
        mv: "move files to/from",
        cp: "copy files to/from",
        cat: "concatenate files from",
        head: "read the beginning of files from",
        tail: "read the end of files from",
        sort: "sort contents of files from",
        uniq: "filter duplicate lines from files in",
        wc: "count lines/words/bytes in files from",
        cut: "extract columns from files in",
        paste: "merge files from",
        column: "format files from",
        tr: "transform text from files in",
        file: "examine file types in",
        stat: "read file stats from",
        diff: "compare files from",
        awk: "process text from files in",
        strings: "extract strings from files in",
        hexdump: "display hex dump of files from",
        od: "display octal dump of files from",
        base64: "encode/decode files from",
        nl: "number lines in files from",
        grep: "search for patterns in files from",
        rg: "search for patterns in files from",
        sed: "edit files in",
        git: "access files with git from",
        jq: "process JSON from files in",
        sha256sum: "compute SHA-256 checksums for files in",
        sha1sum: "compute SHA-1 checksums for files in",
        md5sum: "compute MD5 checksums for files in"
    }, Rk2 = {
        cd: "read",
        ls: "read",
        find: "read",
        mkdir: "create",
        touch: "create",
        rm: "write",
        rmdir: "write",
        mv: "write",
        cp: "write",
        cat: "read",
        head: "read",
        tail: "read",
        sort: "read",
        uniq: "read",
        wc: "read",
        cut: "read",
        paste: "read",
        column: "read",
        tr: "read",
        file: "read",
        stat: "read",
        diff: "read",
        awk: "read",
        strings: "read",
        hexdump: "read",
        od: "read",
        base64: "read",
        nl: "read",
        grep: "read",
        rg: "read",
        sed: "write",
        git: "read",
        jq: "read",
        sha256sum: "read",
        sha1sum: "read",
        md5sum: "read"
    }, xm5 = {
        mv: (A) => !A.some((Q) => Q?.startsWith("-")),
        cp: (A) => !A.some((Q) => Q?.startsWith("-"))
    }
});


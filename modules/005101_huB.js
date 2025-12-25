var huB = O(() => {
    D00();
    D00();
    mj3 = (() => {
        let Q;
        return async function() {
            if (Q) return Q;
            let B = "/etc/wsl.conf",
                G = !1;
            try {
                await fuB.access(B, uj3.F_OK), G = !0
            } catch {}
            if (!G) return "/mnt/";
            let Z = await fuB.readFile(B, {
                    encoding: "utf8"
                }),
                Y = /(?<!#.*)root\s*=\s*(?<mountPoint>.*)/g.exec(Z);
            if (!Y) return "/mnt/";
            return Q = Y.groups.mountPoint.trim(), Q = Q.endsWith("/") ? Q : `${Q}/`, Q
        }
    })()
});


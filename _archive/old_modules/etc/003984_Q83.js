function Q83() {
    if (typeof navigator > "u" || !navigator) return null;
    let A = [{
        key: "edge",
        pattern: /Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    }, {
        key: "ie",
        pattern: /MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    }, {
        key: "ie",
        pattern: /Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/
    }, {
        key: "chrome",
        pattern: /Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    }, {
        key: "firefox",
        pattern: /Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
    }, {
        key: "safari",
        pattern: /(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/
    }];
    for (let {
            key: Q,
            pattern: B
        }
        of A) {
        let G = B.exec(navigator.userAgent);
        if (G) {
            let Z = G[1] || 0,
                Y = G[2] || 0,
                J = G[3] || 0;
            return {
                browser: Q,
                version: `${Z}.${Y}.${J}`
            }
        }
    }
    return null
}

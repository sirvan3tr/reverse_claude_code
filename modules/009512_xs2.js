function xs2({
    shell: A
}) {
    switch (A.status) {
        case "completed":
            return _DA.default.createElement(C, {
                color: "success",
                dimColor: !0
            }, "done");
        case "failed":
            return _DA.default.createElement(C, {
                color: "error",
                dimColor: !0
            }, "error");
        case "killed":
            return _DA.default.createElement(C, {
                color: "error",
                dimColor: !0
            }, "killed");
        case "running":
        case "pending": {
            let Q = YIA(A.id),
                B = S17(Q);
            if (!B) return _DA.default.createElement(C, {
                dimColor: !0
            }, "no output");
            return _DA.default.createElement(C, {
                dimColor: !0
            }, r5(B, 20, !0))
        }
    }
}


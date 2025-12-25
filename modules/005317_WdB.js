function WdB(A) {
    switch (A.type) {
        case "image": {
            let {
                originalSize: Q
            } = A.file, B = HI(Q);
            return j5.createElement(k0, {
                height: 1
            }, j5.createElement(C, null, "Read image (", B, ")"))
        }
        case "notebook": {
            let {
                cells: Q
            } = A.file;
            if (!Q || Q.length < 1) return j5.createElement(C, {
                color: "error"
            }, "No cells found in notebook");
            return j5.createElement(k0, {
                height: 1
            }, j5.createElement(C, null, "Read ", j5.createElement(C, {
                bold: !0
            }, Q.length), " cells"))
        }
        case "pdf": {
            let {
                originalSize: Q
            } = A.file, B = HI(Q);
            return j5.createElement(k0, {
                height: 1
            }, j5.createElement(C, null, "Read PDF (", B, ")"))
        }
        case "text": {
            let {
                numLines: Q
            } = A.file;
            return j5.createElement(k0, {
                height: 1
            }, j5.createElement(C, null, "Read ", j5.createElement(C, {
                bold: !0
            }, Q), " ", Q === 1 ? "line" : "lines"))
        }
    }
}


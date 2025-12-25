var XCQ = U((JCQ) => {
    Object.defineProperty(JCQ, "__esModule", {
        value: !0
    });
    JCQ.parseXML = ur4;
    var gr4 = YCQ(),
        Oj1 = new gr4.XMLParser({
            attributeNamePrefix: "",
            htmlEntities: !0,
            ignoreAttributes: !1,
            ignoreDeclaration: !0,
            parseTagValue: !1,
            trimValues: !1,
            tagValueProcessor: (A, Q) => Q.trim() === "" && Q.includes(`
`) ? "" : void 0
        });
    Oj1.addEntity("#xD", "\r");
    Oj1.addEntity("#10", `
`);

    function ur4(A) {
        return Oj1.parse(A, !0)
    }
});

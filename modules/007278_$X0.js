var $X0 = U((zV2) => {
    var pw = zV2;
    pw.build = "minimal";
    pw.Writer = SG1();
    pw.BufferWriter = QV2();
    pw.Reader = yG1();
    pw.BufferReader = KV2();
    pw.util = dk();
    pw.rpc = zX0();
    pw.roots = CX0();
    pw.configure = EV2;

    function EV2() {
        pw.util._configure(), pw.Writer._configure(pw.BufferWriter), pw.Reader._configure(pw.BufferReader)
    }
    EV2()
});

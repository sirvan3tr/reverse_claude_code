var BF0 = U((Zh5, _$) => {
    var mx2 = Ux2(),
        Gh5 = ux2();

    function QF0(A, Q) {
        return function() {
            throw Error("Function yaml." + A + " is removed in js-yaml 4. Use yaml." + Q + " instead, which is now safe by default.")
        }
    }
    Zh5.Type = Nz();
    Zh5.Schema = PD0();
    Zh5.FAILSAFE_SCHEMA = vD0();
    Zh5.JSON_SCHEMA = nJ1();
    Zh5.CORE_SCHEMA = nJ1();
    Zh5.DEFAULT_SCHEMA = aJ1();
    Zh5.load = mx2.load;
    Zh5.loadAll = mx2.loadAll;
    Zh5.dump = Gh5.dump;
    Zh5.YAMLException = OHA();
    Zh5.types = {
        binary: dD0(),
        float: hD0(),
        map: yD0(),
        null: kD0(),
        pairs: cD0(),
        set: lD0(),
        timestamp: gD0(),
        bool: bD0(),
        int: fD0(),
        merge: uD0(),
        omap: pD0(),
        seq: xD0(),
        str: SD0()
    };
    Zh5.safeLoad = QF0("safeLoad", "load");
    Zh5.safeLoadAll = QF0("safeLoadAll", "loadAll");
    Zh5.safeDump = QF0("safeDump", "dump")
});

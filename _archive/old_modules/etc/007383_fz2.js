var fz2 = U((yCZ, bz2) => {
    var Z7 = bz2.exports = $X0();
    Z7.build = "light";

    function Xw5(A, Q, B) {
        if (typeof Q === "function") B = Q, Q = new Z7.Root;
        else if (!Q) Q = new Z7.Root;
        return Q.load(A, B)
    }
    Z7.load = Xw5;

    function Iw5(A, Q) {
        if (!Q) Q = new Z7.Root;
        return Q.loadSync(A)
    }
    Z7.loadSync = Iw5;
    Z7.encoder = hI0();
    Z7.decoder = _I0();
    Z7.verifier = PI0();
    Z7.converter = yI0();
    Z7.ReflectionObject = oo();
    Z7.Namespace = qVA();
    Z7.Root = wZ1();
    Z7.Enum = cP();
    Z7.Type = zZ1();
    Z7.Field = ao();
    Z7.OneOf = X9A();
    Z7.MapField = KZ1();
    Z7.Service = HZ1();
    Z7.Method = VZ1();
    Z7.Message = DZ1();
    Z7.wrappers = vI0();
    Z7.types = I9A();
    Z7.util = XD();
    Z7.ReflectionObject._configure(Z7.Root);
    Z7.Namespace._configure(Z7.Type, Z7.Service, Z7.Enum);
    Z7.Root._configure(Z7.Type);
    Z7.Field._configure(Z7.Type)
});

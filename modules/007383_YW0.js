var YW0 = U((UC2) => {
    Object.defineProperty(UC2, "__esModule", {
        value: !0
    });
    UC2.loadFileDescriptorSetFromObject = UC2.loadFileDescriptorSetFromBuffer = UC2.fromJSON = UC2.loadSync = UC2.load = UC2.IdempotencyLevel = UC2.isAnyExtension = UC2.Long = void 0;
    var ew5 = rE2(),
        tk = MZ1(),
        GW0 = GC2(),
        ZW0 = HC2(),
        Aq5 = DC2();
    UC2.Long = Aq5;

    function Qq5(A) {
        return "@type" in A && typeof A["@type"] === "string"
    }
    UC2.isAnyExtension = Qq5;
    var EC2;
    (function(A) {
        A.IDEMPOTENCY_UNKNOWN = "IDEMPOTENCY_UNKNOWN", A.NO_SIDE_EFFECTS = "NO_SIDE_EFFECTS", A.IDEMPOTENT = "IDEMPOTENT"
    })(EC2 = UC2.IdempotencyLevel || (UC2.IdempotencyLevel = {}));
    var zC2 = {
        longs: String,
        enums: String,
        bytes: String,
        defaults: !0,
        oneofs: !0,
        json: !0
    };

    function Bq5(A, Q) {
        if (A === "") return Q;
        else return A + "." + Q
    }

    function Gq5(A) {
        return A instanceof tk.Service || A instanceof tk.Type || A instanceof tk.Enum
    }

    function Zq5(A) {
        return A instanceof tk.Namespace || A instanceof tk.Root
    }

    function CC2(A, Q) {
        let B = Bq5(Q, A.name);
        if (Gq5(A)) return [
            [B, A]
        ];
        else if (Zq5(A) && typeof A.nested < "u") return Object.keys(A.nested).map((G) => {
            return CC2(A.nested[G], B)
        }).reduce((G, Z) => G.concat(Z), []);
        return []
    }

    function AW0(A, Q) {
        return function(G) {
            return A.toObject(A.decode(G), Q)
        }
    }

    function QW0(A) {
        return function(B) {
            if (Array.isArray(B)) throw Error(`Failed to serialize message: expected object with ${A.name} structure, got array instead`);
            let G = A.fromObject(B);
            return A.encode(G).finish()
        }
    }

    function Yq5(A) {
        return (A || []).reduce((Q, B) => {
            for (let [G, Z] of Object.entries(B)) switch (G) {
                case "uninterpreted_option":
                    Q.uninterpreted_option.push(B.uninterpreted_option);
                    break;
                default:
                    Q[G] = Z
            }
            return Q
        }, {
            deprecated: !1,
            idempotency_level: EC2.IDEMPOTENCY_UNKNOWN,
            uninterpreted_option: []
        })
    }

    function Jq5(A, Q, B, G) {
        let {
            resolvedRequestType: Z,
            resolvedResponseType: Y
        } = A;
        return {
            path: "/" + Q + "/" + A.name,
            requestStream: !!A.requestStream,
            responseStream: !!A.responseStream,
            requestSerialize: QW0(Z),
            requestDeserialize: AW0(Z, B),
            responseSerialize: QW0(Y),
            responseDeserialize: AW0(Y, B),
            originalName: ew5(A.name),
            requestType: BW0(Z, B, G),
            responseType: BW0(Y, B, G),
            options: Yq5(A.parsedOptions)
        }
    }

    function Xq5(A, Q, B, G) {
        let Z = {};
        for (let Y of A.methodsArray) Z[Y.name] = Jq5(Y, Q, B, G);
        return Z
    }

    function BW0(A, Q, B) {
        let G = A.toDescriptor("proto3");
        return {
            format: "Protocol Buffer 3 DescriptorProto",
            type: G.$type.toObject(G, zC2),
            fileDescriptorProtos: B,
            serialize: QW0(A),
            deserialize: AW0(A, Q)
        }
    }

    function Iq5(A, Q) {
        let B = A.toDescriptor("proto3");
        return {
            format: "Protocol Buffer 3 EnumDescriptorProto",
            type: B.$type.toObject(B, zC2),
            fileDescriptorProtos: Q
        }
    }

    function Wq5(A, Q, B, G) {
        if (A instanceof tk.Service) return Xq5(A, Q, B, G);
        else if (A instanceof tk.Type) return BW0(A, B, G);
        else if (A instanceof tk.Enum) return Iq5(A, G);
        else throw Error("Type mismatch in reflection object handling")
    }

    function jZ1(A, Q) {
        let B = {};
        A.resolveAll();
        let Z = A.toDescriptor("proto3").file.map((Y) => Buffer.from(GW0.FileDescriptorProto.encode(Y).finish()));
        for (let [Y, J] of CC2(A, "")) B[Y] = Wq5(J, Y, Q, Z);
        return B
    }

    function $C2(A, Q) {
        Q = Q || {};
        let B = tk.Root.fromDescriptor(A);
        return B.resolveAll(), jZ1(B, Q)
    }

    function Kq5(A, Q) {
        return (0, ZW0.loadProtosWithOptions)(A, Q).then((B) => {
            return jZ1(B, Q)
        })
    }
    UC2.load = Kq5;

    function Vq5(A, Q) {
        let B = (0, ZW0.loadProtosWithOptionsSync)(A, Q);
        return jZ1(B, Q)
    }
    UC2.loadSync = Vq5;

    function Hq5(A, Q) {
        Q = Q || {};
        let B = tk.Root.fromJSON(A);
        return B.resolveAll(), jZ1(B, Q)
    }
    UC2.fromJSON = Hq5;

    function Dq5(A, Q) {
        let B = GW0.FileDescriptorSet.decode(A);
        return $C2(B, Q)
    }
    UC2.loadFileDescriptorSetFromBuffer = Dq5;

    function Fq5(A, Q) {
        let B = GW0.FileDescriptorSet.fromObject(A);
        return $C2(B, Q)
    }
    UC2.loadFileDescriptorSetFromObject = Fq5;
    (0, ZW0.addCommonProtos)()
});

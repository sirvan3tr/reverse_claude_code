function MV(A, Q) {
    let B = Q ?? {
        seen: new Set
    };
    if (B.seen.has(A)) return !1;
    B.seen.add(A);
    let Z = A._zod.def;
    switch (Z.type) {
        case "string":
        case "number":
        case "bigint":
        case "boolean":
        case "date":
        case "symbol":
        case "undefined":
        case "null":
        case "any":
        case "unknown":
        case "never":
        case "void":
        case "literal":
        case "enum":
        case "nan":
        case "file":
        case "template_literal":
            return !1;
        case "array":
            return MV(Z.element, B);
        case "object": {
            for (let Y in Z.shape)
                if (MV(Z.shape[Y], B)) return !0;
            return !1
        }
        case "union": {
            for (let Y of Z.options)
                if (MV(Y, B)) return !0;
            return !1
        }
        case "intersection":
            return MV(Z.left, B) || MV(Z.right, B);
        case "tuple": {
            for (let Y of Z.items)
                if (MV(Y, B)) return !0;
            if (Z.rest && MV(Z.rest, B)) return !0;
            return !1
        }
        case "record":
            return MV(Z.keyType, B) || MV(Z.valueType, B);
        case "map":
            return MV(Z.keyType, B) || MV(Z.valueType, B);
        case "set":
            return MV(Z.valueType, B);
        case "promise":
        case "optional":
        case "nonoptional":
        case "nullable":
        case "readonly":
            return MV(Z.innerType, B);
        case "lazy":
            return MV(Z.getter(), B);
        case "default":
            return MV(Z.innerType, B);
        case "prefault":
            return MV(Z.innerType, B);
        case "custom":
            return !1;
        case "transform":
            return !0;
        case "pipe":
            return MV(Z.in, B) || MV(Z.out, B);
        case "success":
            return !1;
        case "catch":
            return !1;
        default:
    }
    throw Error(`Unknown schema type: ${Z.type}`)
}

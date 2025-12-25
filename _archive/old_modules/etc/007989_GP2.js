var GP2 = (A, Q, B) => {
    switch (Q) {
        case IB.ZodString:
            return vJ1(A, B);
        case IB.ZodNumber:
            return nT2(A, B);
        case IB.ZodObject:
            return aT2(A, B);
        case IB.ZodBigInt:
            return ST2(A, B);
        case IB.ZodBoolean:
            return xT2();
        case IB.ZodDate:
            return lH0(A, B);
        case IB.ZodUndefined:
            return AP2();
        case IB.ZodNull:
            return pT2(B);
        case IB.ZodArray:
            return PT2(A, B);
        case IB.ZodUnion:
        case IB.ZodDiscriminatedUnion:
            return lT2(A, B);
        case IB.ZodIntersection:
            return fT2(A, B);
        case IB.ZodTuple:
            return eT2(A, B);
        case IB.ZodRecord:
            return bJ1(A, B);
        case IB.ZodLiteral:
            return hT2(A, B);
        case IB.ZodEnum:
            return bT2(A);
        case IB.ZodNativeEnum:
            return mT2(A);
        case IB.ZodNullable:
            return iT2(A, B);
        case IB.ZodOptional:
            return oT2(A, B);
        case IB.ZodMap:
            return uT2(A, B);
        case IB.ZodSet:
            return tT2(A, B);
        case IB.ZodLazy:
            return () => A.getter()._def;
        case IB.ZodPromise:
            return sT2(A, B);
        case IB.ZodNaN:
        case IB.ZodNever:
            return dT2();
        case IB.ZodEffects:
            return kT2(A, B);
        case IB.ZodAny:
            return TT2();
        case IB.ZodUnknown:
            return QP2();
        case IB.ZodDefault:
            return vT2(A, B);
        case IB.ZodBranded:
            return xJ1(A, B);
        case IB.ZodReadonly:
            return BP2(A, B);
        case IB.ZodCatch:
            return yT2(A, B);
        case IB.ZodPipeline:
            return rT2(A, B);
        case IB.ZodFunction:
        case IB.ZodVoid:
        case IB.ZodSymbol:
            return;
        default:
            return ((G) => {
                return
            })(Q)
    }
};

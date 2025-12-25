var Zr8 = (A, Q) => {
        if ("position" in Q) A.setPositionType(Q.position === "absolute" ? QYA.Absolute : QYA.Relative)
    },
    Yr8 = (A, Q) => {
        if ("margin" in Q) A.setMargin(M3.All, Q.margin ?? 0);
        if ("marginX" in Q) A.setMargin(M3.Horizontal, Q.marginX ?? 0);
        if ("marginY" in Q) A.setMargin(M3.Vertical, Q.marginY ?? 0);
        if ("marginLeft" in Q) A.setMargin(M3.Start, Q.marginLeft || 0);
        if ("marginRight" in Q) A.setMargin(M3.End, Q.marginRight || 0);
        if ("marginTop" in Q) A.setMargin(M3.Top, Q.marginTop || 0);
        if ("marginBottom" in Q) A.setMargin(M3.Bottom, Q.marginBottom || 0)
    },
    Jr8 = (A, Q) => {
        if ("padding" in Q) A.setPadding(M3.All, Q.padding ?? 0);
        if ("paddingX" in Q) A.setPadding(M3.Horizontal, Q.paddingX ?? 0);
        if ("paddingY" in Q) A.setPadding(M3.Vertical, Q.paddingY ?? 0);
        if ("paddingLeft" in Q) A.setPadding(M3.Left, Q.paddingLeft || 0);
        if ("paddingRight" in Q) A.setPadding(M3.Right, Q.paddingRight || 0);
        if ("paddingTop" in Q) A.setPadding(M3.Top, Q.paddingTop || 0);
        if ("paddingBottom" in Q) A.setPadding(M3.Bottom, Q.paddingBottom || 0)
    },
    Xr8 = (A, Q) => {
        if ("flexGrow" in Q) A.setFlexGrow(Q.flexGrow ?? 0);
        if ("flexShrink" in Q) A.setFlexShrink(typeof Q.flexShrink === "number" ? Q.flexShrink : 1);
        if ("flexWrap" in Q) {
            if (Q.flexWrap === "nowrap") A.setFlexWrap(p1A.NoWrap);
            if (Q.flexWrap === "wrap") A.setFlexWrap(p1A.Wrap);
            if (Q.flexWrap === "wrap-reverse") A.setFlexWrap(p1A.WrapReverse)
        }
        if ("flexDirection" in Q) {
            if (Q.flexDirection === "row") A.setFlexDirection(qg.Row);
            if (Q.flexDirection === "row-reverse") A.setFlexDirection(qg.RowReverse);
            if (Q.flexDirection === "column") A.setFlexDirection(qg.Column);
            if (Q.flexDirection === "column-reverse") A.setFlexDirection(qg.ColumnReverse)
        }
        if ("flexBasis" in Q)
            if (typeof Q.flexBasis === "number") A.setFlexBasis(Q.flexBasis);
            else if (typeof Q.flexBasis === "string") A.setFlexBasisPercent(Number.parseInt(Q.flexBasis, 10));
        else A.setFlexBasis(Number.NaN);
        if ("alignItems" in Q) {
            if (Q.alignItems === "stretch" || !Q.alignItems) A.setAlignItems(yH.Stretch);
            if (Q.alignItems === "flex-start") A.setAlignItems(yH.FlexStart);
            if (Q.alignItems === "center") A.setAlignItems(yH.Center);
            if (Q.alignItems === "flex-end") A.setAlignItems(yH.FlexEnd)
        }
        if ("alignSelf" in Q) {
            if (Q.alignSelf === "auto" || !Q.alignSelf) A.setAlignSelf(yH.Auto);
            if (Q.alignSelf === "flex-start") A.setAlignSelf(yH.FlexStart);
            if (Q.alignSelf === "center") A.setAlignSelf(yH.Center);
            if (Q.alignSelf === "flex-end") A.setAlignSelf(yH.FlexEnd)
        }
        if ("justifyContent" in Q) {
            if (Q.justifyContent === "flex-start" || !Q.justifyContent) A.setJustifyContent(ON.FlexStart);
            if (Q.justifyContent === "center") A.setJustifyContent(ON.Center);
            if (Q.justifyContent === "flex-end") A.setJustifyContent(ON.FlexEnd);
            if (Q.justifyContent === "space-between") A.setJustifyContent(ON.SpaceBetween);
            if (Q.justifyContent === "space-around") A.setJustifyContent(ON.SpaceAround);
            if (Q.justifyContent === "space-evenly") A.setJustifyContent(ON.SpaceEvenly)
        }
    },
    Ir8 = (A, Q) => {
        if ("width" in Q)
            if (typeof Q.width === "number") A.setWidth(Q.width);
            else if (typeof Q.width === "string") A.setWidthPercent(Number.parseInt(Q.width, 10));
        else A.setWidthAuto();
        if ("height" in Q)
            if (typeof Q.height === "number") A.setHeight(Q.height);
            else if (typeof Q.height === "string") A.setHeightPercent(Number.parseInt(Q.height, 10));
        else A.setHeightAuto();
        if ("minWidth" in Q)
            if (typeof Q.minWidth === "string") A.setMinWidthPercent(Number.parseInt(Q.minWidth, 10));
            else A.setMinWidth(Q.minWidth ?? 0);
        if ("minHeight" in Q)
            if (typeof Q.minHeight === "string") A.setMinHeightPercent(Number.parseInt(Q.minHeight, 10));
            else A.setMinHeight(Q.minHeight ?? 0);
        if ("maxWidth" in Q)
            if (typeof Q.maxWidth === "string") A.setMaxWidthPercent(Number.parseInt(Q.maxWidth, 10));
            else A.setMaxWidth(Q.maxWidth ?? 0);
        if ("maxHeight" in Q)
            if (typeof Q.maxHeight === "string") A.setMaxHeightPercent(Number.parseInt(Q.maxHeight, 10));
            else A.setMaxHeight(Q.maxHeight ?? 0)
    },
    Wr8 = (A, Q) => {
        if ("display" in Q) A.setDisplay(Q.display === "flex" ? ej.Flex : ej.None)
    },
    Kr8 = (A, Q) => {
        if ("borderStyle" in Q) {
            let B = Q.borderStyle ? 1 : 0;
            if (Q.borderTop !== !1) A.setBorder(M3.Top, B);
            if (Q.borderBottom !== !1) A.setBorder(M3.Bottom, B);
            if (Q.borderLeft !== !1) A.setBorder(M3.Left, B);
            if (Q.borderRight !== !1) A.setBorder(M3.Right, B)
        }
    },
    Vr8 = (A, Q) => {
        if ("gap" in Q) A.setGap(d1A.All, Q.gap ?? 0);
        if ("columnGap" in Q) A.setGap(d1A.Column, Q.columnGap ?? 0);
        if ("rowGap" in Q) A.setGap(d1A.Row, Q.rowGap ?? 0)
    },
    Hr8 = (A, Q = {}) => {
        Zr8(A, Q), Yr8(A, Q), Jr8(A, Q), Xr8(A, Q), Ir8(A, Q), Wr8(A, Q), Kr8(A, Q), Vr8(A, Q)
    },
    Pc1;

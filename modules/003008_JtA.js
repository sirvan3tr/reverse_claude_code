var JtA = O(() => {
    yH = function(A) {
        return A[A.Auto = 0] = "Auto", A[A.FlexStart = 1] = "FlexStart", A[A.Center = 2] = "Center", A[A.FlexEnd = 3] = "FlexEnd", A[A.Stretch = 4] = "Stretch", A[A.Baseline = 5] = "Baseline", A[A.SpaceBetween = 6] = "SpaceBetween", A[A.SpaceAround = 7] = "SpaceAround", A[A.SpaceEvenly = 8] = "SpaceEvenly", A
    }({}), HJB = function(A) {
        return A[A.BorderBox = 0] = "BorderBox", A[A.ContentBox = 1] = "ContentBox", A
    }({}), DJB = function(A) {
        return A[A.Width = 0] = "Width", A[A.Height = 1] = "Height", A
    }({}), m1A = function(A) {
        return A[A.Inherit = 0] = "Inherit", A[A.LTR = 1] = "LTR", A[A.RTL = 2] = "RTL", A
    }({}), ej = function(A) {
        return A[A.Flex = 0] = "Flex", A[A.None = 1] = "None", A[A.Contents = 2] = "Contents", A
    }({}), M3 = function(A) {
        return A[A.Left = 0] = "Left", A[A.Top = 1] = "Top", A[A.Right = 2] = "Right", A[A.Bottom = 3] = "Bottom", A[A.Start = 4] = "Start", A[A.End = 5] = "End", A[A.Horizontal = 6] = "Horizontal", A[A.Vertical = 7] = "Vertical", A[A.All = 8] = "All", A
    }({}), eZA = function(A) {
        return A[A.None = 0] = "None", A[A.StretchFlexBasis = 1] = "StretchFlexBasis", A[A.AbsolutePositionWithoutInsetsExcludesPadding = 2] = "AbsolutePositionWithoutInsetsExcludesPadding", A[A.AbsolutePercentAgainstInnerSize = 4] = "AbsolutePercentAgainstInnerSize", A[A.All = 2147483647] = "All", A[A.Classic = 2147483646] = "Classic", A
    }({}), _o8 = function(A) {
        return A[A.WebFlexBasis = 0] = "WebFlexBasis", A
    }({}), qg = function(A) {
        return A[A.Column = 0] = "Column", A[A.ColumnReverse = 1] = "ColumnReverse", A[A.Row = 2] = "Row", A[A.RowReverse = 3] = "RowReverse", A
    }({}), d1A = function(A) {
        return A[A.Column = 0] = "Column", A[A.Row = 1] = "Row", A[A.All = 2] = "All", A
    }({}), ON = function(A) {
        return A[A.FlexStart = 0] = "FlexStart", A[A.Center = 1] = "Center", A[A.FlexEnd = 2] = "FlexEnd", A[A.SpaceBetween = 3] = "SpaceBetween", A[A.SpaceAround = 4] = "SpaceAround", A[A.SpaceEvenly = 5] = "SpaceEvenly", A
    }({}), AYA = function(A) {
        return A[A.Error = 0] = "Error", A[A.Warn = 1] = "Warn", A[A.Info = 2] = "Info", A[A.Debug = 3] = "Debug", A[A.Verbose = 4] = "Verbose", A[A.Fatal = 5] = "Fatal", A
    }({}), CNA = function(A) {
        return A[A.Undefined = 0] = "Undefined", A[A.Exactly = 1] = "Exactly", A[A.AtMost = 2] = "AtMost", A
    }({}), FJB = function(A) {
        return A[A.Default = 0] = "Default", A[A.Text = 1] = "Text", A
    }({}), Wc1 = function(A) {
        return A[A.Visible = 0] = "Visible", A[A.Hidden = 1] = "Hidden", A[A.Scroll = 2] = "Scroll", A
    }({}), QYA = function(A) {
        return A[A.Static = 0] = "Static", A[A.Relative = 1] = "Relative", A[A.Absolute = 2] = "Absolute", A
    }({}), tj = function(A) {
        return A[A.Undefined = 0] = "Undefined", A[A.Point = 1] = "Point", A[A.Percent = 2] = "Percent", A[A.Auto = 3] = "Auto", A
    }({}), p1A = function(A) {
        return A[A.NoWrap = 0] = "NoWrap", A[A.Wrap = 1] = "Wrap", A[A.WrapReverse = 2] = "WrapReverse", A
    }({}), jo8 = {
        ALIGN_AUTO: yH.Auto,
        ALIGN_FLEX_START: yH.FlexStart,
        ALIGN_CENTER: yH.Center,
        ALIGN_FLEX_END: yH.FlexEnd,
        ALIGN_STRETCH: yH.Stretch,
        ALIGN_BASELINE: yH.Baseline,
        ALIGN_SPACE_BETWEEN: yH.SpaceBetween,
        ALIGN_SPACE_AROUND: yH.SpaceAround,
        ALIGN_SPACE_EVENLY: yH.SpaceEvenly,
        BOX_SIZING_BORDER_BOX: HJB.BorderBox,
        BOX_SIZING_CONTENT_BOX: HJB.ContentBox,
        DIMENSION_WIDTH: DJB.Width,
        DIMENSION_HEIGHT: DJB.Height,
        DIRECTION_INHERIT: m1A.Inherit,
        DIRECTION_LTR: m1A.LTR,
        DIRECTION_RTL: m1A.RTL,
        DISPLAY_FLEX: ej.Flex,
        DISPLAY_NONE: ej.None,
        DISPLAY_CONTENTS: ej.Contents,
        EDGE_LEFT: M3.Left,
        EDGE_TOP: M3.Top,
        EDGE_RIGHT: M3.Right,
        EDGE_BOTTOM: M3.Bottom,
        EDGE_START: M3.Start,
        EDGE_END: M3.End,
        EDGE_HORIZONTAL: M3.Horizontal,
        EDGE_VERTICAL: M3.Vertical,
        EDGE_ALL: M3.All,
        ERRATA_NONE: eZA.None,
        ERRATA_STRETCH_FLEX_BASIS: eZA.StretchFlexBasis,
        ERRATA_ABSOLUTE_POSITION_WITHOUT_INSETS_EXCLUDES_PADDING: eZA.AbsolutePositionWithoutInsetsExcludesPadding,
        ERRATA_ABSOLUTE_PERCENT_AGAINST_INNER_SIZE: eZA.AbsolutePercentAgainstInnerSize,
        ERRATA_ALL: eZA.All,
        ERRATA_CLASSIC: eZA.Classic,
        EXPERIMENTAL_FEATURE_WEB_FLEX_BASIS: _o8.WebFlexBasis,
        FLEX_DIRECTION_COLUMN: qg.Column,
        FLEX_DIRECTION_COLUMN_REVERSE: qg.ColumnReverse,
        FLEX_DIRECTION_ROW: qg.Row,
        FLEX_DIRECTION_ROW_REVERSE: qg.RowReverse,
        GUTTER_COLUMN: d1A.Column,
        GUTTER_ROW: d1A.Row,
        GUTTER_ALL: d1A.All,
        JUSTIFY_FLEX_START: ON.FlexStart,
        JUSTIFY_CENTER: ON.Center,
        JUSTIFY_FLEX_END: ON.FlexEnd,
        JUSTIFY_SPACE_BETWEEN: ON.SpaceBetween,
        JUSTIFY_SPACE_AROUND: ON.SpaceAround,
        JUSTIFY_SPACE_EVENLY: ON.SpaceEvenly,
        LOG_LEVEL_ERROR: AYA.Error,
        LOG_LEVEL_WARN: AYA.Warn,
        LOG_LEVEL_INFO: AYA.Info,
        LOG_LEVEL_DEBUG: AYA.Debug,
        LOG_LEVEL_VERBOSE: AYA.Verbose,
        LOG_LEVEL_FATAL: AYA.Fatal,
        MEASURE_MODE_UNDEFINED: CNA.Undefined,
        MEASURE_MODE_EXACTLY: CNA.Exactly,
        MEASURE_MODE_AT_MOST: CNA.AtMost,
        NODE_TYPE_DEFAULT: FJB.Default,
        NODE_TYPE_TEXT: FJB.Text,
        OVERFLOW_VISIBLE: Wc1.Visible,
        OVERFLOW_HIDDEN: Wc1.Hidden,
        OVERFLOW_SCROLL: Wc1.Scroll,
        POSITION_TYPE_STATIC: QYA.Static,
        POSITION_TYPE_RELATIVE: QYA.Relative,
        POSITION_TYPE_ABSOLUTE: QYA.Absolute,
        UNIT_UNDEFINED: tj.Undefined,
        UNIT_POINT: tj.Point,
        UNIT_PERCENT: tj.Percent,
        UNIT_AUTO: tj.Auto,
        WRAP_NO_WRAP: p1A.NoWrap,
        WRAP_WRAP: p1A.Wrap,
        WRAP_WRAP_REVERSE: p1A.WrapReverse
    }, EJB = jo8
});


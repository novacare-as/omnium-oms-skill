# OmniumRoundingRangeRule

A rounding rule for one price range of a rounding policy.

**Fields:**

- `minPrice`: number (decimal), nullable — The lowest price the rule applies to. Null means no lower limit.
- `maxPrice`: number (decimal), nullable — The highest price the rule applies to. Null or 0 means no upper limit.
- `methodKey`: string, nullable — The rounding method: RoundToNearest, RoundDownToNearest or RoundToNicePrice. With an unknown method the price stays as it is.
- `roundTo`: integer (int32), nullable — The unit that RoundToNearest and RoundDownToNearest round to, for example 10. Defaults to 1. RoundToNearest rounds a midpoint away from zero.
- `step`: integer (int32), nullable — The step that RoundToNicePrice rounds to, for example 10. Defaults to 10.
- `offset`: number (decimal), nullable — The amount that RoundToNicePrice subtracts from the rounded-up price in the niceup mode, for example 1 to make 100 into 99. Defaults to 1.
- `mode`: string, nullable — The mode of RoundToNicePrice: `niceup` (round up to the step, then subtract the offset), `up` or `down`. The mode ignores case, and empty means niceup. Another value leaves the price as it is.

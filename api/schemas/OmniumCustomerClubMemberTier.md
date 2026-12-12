# OmniumCustomerClubMemberTier

The tier (level) of a customer club member.

**Fields:**

- `tierId`: string, nullable — Id for the tier
- `name`: string, nullable — Name for the tier
- `tierStart`: string (date-time), nullable — Date for when the customer entered the Tier/Level
- `tierEnd`: string (date-time), nullable — Date for when the customer will leave the Tier/Level
- `qualifyingAmount`: number (decimal), nullable — Amount that counts toward the tier
- `amountToNextTier`: number (decimal), nullable — Amount to reach next tier

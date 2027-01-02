# Step Discounts

Source: https://docs.omnium.no/docs/Prices/Promotions/stepDiscounts

> How percentage steps and amount steps work in category and brand promotions, and which price Omnium compares with the step limits when other discounts apply.

A step discount grows with the amount the customer spends, for example 10% from 500 NOK and 20% from 1,000 NOK. You set it up as percentage steps or amount steps on the reward of a [category/brand promotion](../Promotions.md) (`promotionType: 1`).

Omnium compares the step limits with the price **after sale prices and promotions with a higher priority**. A customer who gets a kit or multi-buy price first must still pay enough after that discount to reach the step.

* * *

## Set Up Percentage Steps and Amount Steps

In the Omnium UI, go to the **Reward** section of the promotion. Turn on **Percentage** to add **Percentage steps**, or turn it off to add **Amount steps**. In the API, set the steps on `reward`.

| Property | Type | Description |
| --- | --- | --- |
| `usePercentage` | bool | `true` for `percentageSteps`, `false` for `amountSteps` |
| `percentageSteps` | array (max 250) | Each step has `amount` (the limit), `percentage`, `currency` and `marketId` |
| `amountSteps` | array (max 250) | Each step has `amountLimit` (the limit), `amount` (the discount), `currency` and `marketId` |

**25% off from 499 NOK:**

```json
{
  "name": "Autumn step campaign",
  "activeFrom": "2026-09-01T00:00:00Z",
  "activeTo": "2026-11-30T23:59:59Z",
  "markets": ["NOR"],
  "priority": 200,
  "canBeCombinedWithOtherPromotions": true,
  "promotionData": {
    "promotionType": 1,
    "categoryAndBrandFilter": {
      "brands": ["Nordlys"]
    },
    "reward": {
      "usePercentage": true,
      "percentageSteps": [
        { "amount": 499, "percentage": 25, "currency": "NOK", "marketId": "NOR" }
      ]
    }
  }
}
```

**100 NOK off from 1,000 NOK** (the `reward` object):

```json
{
  "usePercentage": false,
  "amountSteps": [
    { "amountLimit": 1000, "amount": 100, "currency": "NOK", "marketId": "NOR" }
  ]
}
```

*   The customer gets the highest step they reach. Steps do not add up.
*   A total that is exactly the limit reaches the step.
*   Omnium selects steps by the currency of the order, not by `marketId`. Markets that share a currency also share the steps in that currency.
*   A promotion with steps does not generate product prices, because the discount depends on the cart.

* * *

## Total or Per Item

By default, the limits are compared with the total of the order lines that match the promotion. Other lines in the cart do not count. An amount step is split across the matching lines in proportion to their totals.

For amount steps, you can turn on **Evaluate steps per item** in the Omnium UI. Each item's price is then compared with the limits, and the customer gets the amount of the reached step for every item. This setting is not available in the public API.

With several units on one line, the price per item is what the customer pays for the line, spread evenly over the units.

* * *

## Which Discounts Count Before the Step

The table applies when the step promotion can be combined with other promotions.

| Discount | Effect on the amount compared with the limit |
| --- | --- |
| Sale price | Lowers it |
| Kit, multi-buy or other combinable promotion with a higher priority (lower priority number) | Lowers it |
| Conditional pricing | Lowers it, whatever its priority |
| Promotion with a lower priority | No effect |
| Discount that a user sets on the order line | Replaces the promotions on that line. The line gets no step discount and does not count toward the limit |
| Other combinable manual discount, for example on a product through an integration | No effect, whatever its priority |
| Non-combinable multi-buy with a higher priority | The units it used are left out. Units that are left over count at their own price |
| Other non-combinable promotion with a higher priority | The lines it covers are left out |

If the step promotion cannot be combined with other promotions, lines that already have a promotion are left out. The exception is units left over from a non-combinable multi-buy.

If the step promotion has **Always apply** turned on, it counts all units on the matching lines, including the units a non-combinable promotion used, at the price after that promotion.

If the step promotion has `useDiscountedPriceAsBase: true`, Omnium also calculates the sale price less the earlier discounts that use the sale price as their base. The lower of the two amounts is compared with the limit.

### When the step is not reached

If the price after the earlier discounts does not reach any step, the step promotion is not applied to the order. When promotions are applied in priority order, it then does not block non-combinable promotions with a lower priority on the same lines.

* * *

## Example: Kit Before a Percentage Step

A cart has a shirt at 399 NOK and trousers at 399 NOK, 798 NOK in total. Two combinable promotions match:

1.  Priority 100: a kit that sells the shirt and the trousers together at a fixed price
2.  Priority 200: 25% off from 499 NOK

| Kit price | Amount compared with 499 | Step discount | Customer pays |
| --- | --- | --- | --- |
| 500 NOK | 500 | 125 NOK | 375 NOK |
| 200 NOK | 200 | None | 200 NOK |

If the step promotion has a lower priority number than the kit, the step is compared with the price before the kit, and the kit discount comes in addition. Check the final price before you change the priorities.

* * *

## Exceptions

*   **Bonus points**: when `isBonusPointsReward` is `true`, the limits are compared with the price before other discounts.
*   **Existing orders**: an order that was placed while step limits were compared with the price before other discounts keeps that rule when it is recalculated. The customer keeps the step they paid with.
*   **Bundles**: when the promotion matches a bundle product, the step discount is given only on the components of the bundle, and the step is selected on the price before other promotions. **Evaluate steps per item** gives no discount on bundles.
*   **Product search promotions**: `percentageSteps` on a [product search promotion](productSearchApiReference.md) are compared with the total of the whole order, including tax and shipping, before promotions. The total must be above the limit. The other rules on this page do not apply to them, and they ignore `amountSteps`.
*   **Other promotion types** ignore the steps.

* * *

## Troubleshooting: The Customer Does Not Get the Step

1.  Add up only the lines that match the promotion, not the whole cart.
2.  Use the sale price if an item is on sale.
3.  Subtract kits, multi-buys and other promotions with a lower priority number.
4.  Check that the promotion has a step in the currency of the order.
5.  Check that no user has set a discount on the order line.
6.  Check that the step promotion can be combined with the promotions already on the lines. See [Promotion Combination Logic](../Promotions.md#promotion-combination-logic).

## Related Documentation

*   [Promotions](../Promotions.md)
*   [Kit Promotions API Reference](kitPromotionApiReference.md)
*   [MultiBuy API Reference](multibuyApiReference.md)
*   [Price Filters API Reference](priceFilterApiReference.md)

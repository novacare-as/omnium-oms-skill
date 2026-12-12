# Count Sessions

Source: https://docs.omnium.no/docs/Inventory/count-sessions

> How several employees count parts of the same inventory count in count sessions, how the counted quantity of a line is built from their counts, and what deleting a session does.

When a store or warehouse is counted in parts, several employees can count the same inventory count (stocktaking) at the same time, each in their own **count session**. A session is one employee counting one part, such as one aisle or the back room. Every line of the count keeps the count of each session that counted the SKU, and the counted quantity of the line is the sum of these counts.

Sessions are optional. A count where nobody starts a session works as a count without sessions: each line holds one counted quantity, and the last save of a line wins.

## Start a count session

Employees start a session on the count page of the In-Store app. A session has:

*   a short ID, a code of six characters that is unique within the count
*   an optional name the employee gives it, such as "Aisle 4"
*   the user who started it, taken from the signed-in user, and the time it was started

The sessions are listed on the count, in the `countSessions` field of the [inventory count](inventory-counts-api.md#inventory-count-model). An employee can continue one of their earlier sessions on the count, also on another device.

## How the counted quantity of a line is built

A line that has counts from sessions holds them in its `counts` field: one entry per session that counted the SKU, and one entry without a session for the quantity counted outside a session.

| Situation | What happens on the line |
| --- | --- |
| A session saves its count of a SKU | The session's entry is set to the quantity, as a total and not as a change. The line's counted quantity becomes the sum of all entries, and the line is counted. |
| A session counts a line that was counted before, without a session | The earlier quantity is kept as the entry without a session, and the session's count is added to it. Nothing counted before is lost. |
| A total is saved without a session on a line with counts | Every session keeps its count. The difference between the saved total and the sum of the counts goes into the entry without a session, which can be negative. |
| A session counts a SKU that is not on the count | The SKU is added to the count, marked as added by that session. |
| One count is removed from a line | The line is recalculated from the remaining counts. When the count of the session that added the line is removed and no other count is left, the line is removed from the count. A line that loses its last count otherwise stays on the count as not counted. |

A total saved without a session comes from the Omnium UI, from the [Inventory Counts API](inventory-counts-api.md#lines-counted-in-count-sessions), from an import, or from an In-Store app that counts without an active session.

### Example

Two employees count the same SKU. Kari counts 8 in the back room and Ola counts 3 on the shop floor. The line then shows a counted quantity of 11 with two counts:

| Count | Counted quantity |
| --- | --- |
| Kari Berg, Back room | 8 |
| Ola Hansen, Shop floor | 3 |

A manager then corrects the line to 10 in the Omnium UI. The two session counts stay, and a count without a session of `-1` is added, so the line's counted quantity is 10.

## Delete a count session

Deleting a session removes everything the session counted:

1.  The session's count is removed from every line it counted, and each line is recalculated.
2.  A line the session had added to the count, with no other count on it, is removed from the count.
3.  A line that loses its only count stays on the count as not counted.
4.  The session is removed from the count, and the deletion is written to the event log of the count with the session, the user who deleted it, and the lines and quantity removed.

Two deletes of sessions on the same count never run at the same time, and a stock update started in the Omnium UI or through the API is refused while a session of the count is being deleted. Try again when the delete has finished. A stock update started in the In-Store app does not wait for a session delete, so finish deleting sessions before you update the stock there.

A line that is not counted is applied with a counted quantity of 0 when the stock is updated. After you delete a session, check the lines it had counted before you update the stock.

## After the stock is updated

When the counted quantities are applied to the inventory and a line changed the inventory, the count is completed and its sessions can no longer change: starting a session, saving a session count, removing a count and deleting a session are all refused. A count whose lines all matched the inventory stays open, and its sessions can still change. The stock update applies the counted quantity of each line, which on a line with counts is the sum of its counts.

## Where count sessions are shown

*   **Omnium UI** - the count page shows a **Count sessions** panel with each session's user, name, start time, lines and quantity counted, and a row for what is counted without a session. A line with more than one count shows the sum and opens to the counts of the line, where a count can be changed or removed.
*   **In-Store app** - employees start, continue and finish sessions, count in a session, and see the counts of each line.
*   **Public API** - the [Inventory Counts API](inventory-counts-api.md) returns `countSessions` on the count and `counts` on each line. Sessions cannot be started, and session counts cannot be saved, through the public API.

## Related pages

*   [Inventory Counts API](inventory-counts-api.md)
*   [Inventory API reference](inventory-api.md)

# OmniumAiAssistantSettings

Omnium AI settings.

**Fields:**

- `isEnabled`: boolean — Enables the in-app AI assistant for this tenant. On by default; the question and conversation history are sent to the Claude (Anthropic) API, so a tenant that must keep data in Omnium turns it off.
- `model`: string, nullable — Optional per-tenant model override; falls back to the host-level ClaudeSettings.Model.
- `dailyTokenBudget`: integer (int64), nullable — Optional per-tenant daily Claude token budget (input + output). Null falls back to the host-level ClaudeSettings.DailyTokenBudget; 0 disables the budget check for this tenant.
- `maxGiftCardAmount`: number (decimal), nullable — Maximum amount the assistant may issue on a single gift card. Null falls back to the built-in default (5000); the action refuses larger amounts at both preview and confirm.
- `isReadOnly`: boolean — Restricts the assistant to reading: action tools are withheld from the model and refused at execution. Analytics, lookups and list navigation still work.
- `maxPromotionPercent`: number (decimal), nullable — Largest discount percentage the assistant may put on a promotion. Null means no ceiling — clearance campaigns above any fixed default are normal retail, so this is opt-in.
- `maxPromotionAmount`: number (decimal), nullable — Largest money amount the assistant may take off an item in a promotion. Applies to amount rewards, not to a fixed price, which is a price rather than a discount. Null falls back to the built-in default.
- `maxCartDiscountPercent`: number (decimal), nullable — Largest discount percentage the assistant may apply to a cart or cart line. Null means no ceiling.
- `maxStockAdjustment`: number (decimal), nullable — Largest change in on-hand units a single stock correction may make. Compared against the change from current stock, not the new absolute value. Null means no ceiling.
- `maxBulkOrders`: integer (int32), nullable — Largest number of orders one confirmed bulk action may touch. Null falls back to the built-in default (200), and 1000 is the most it can be. A batch can reallocate that many orders, which runs allocation, notifications and connector exports for each.
- `maxCartLines`: integer (int32), nullable — Largest number of lines one pasted or attached product list may put in a cart through the assistant. Null falls back to the built-in default (200); values above 1000 are capped at 1000. The cart's own maximum number of order lines applies as well.
- `conversationRetentionDays`: integer (int32), nullable — Days conversations are kept for re-opening from history. Null falls back to the built-in default (7); 0 disables history so nothing is retained between questions.
- `logPrompts`: boolean, nullable — Whether the user's prompt text is kept in the application log next to an executed action, and in a stored feature request. When false these still record who did what, but without the question itself.
- `isMcpEnabled`: boolean — Lets external AI clients (Claude, ChatGPT) use the assistant's tools over MCP, as the signed-in Omnium user. It does not need `IsEnabled`: the in-app assistant can stay off. Tool results leave Omnium for the AI vendor the user connects. On by default, like `IsEnabled`; either way only Omnium employees get in (`AiAccessGate`).
- `mcpAllowActions`: boolean — Lets an MCP client prepare and confirm changes. Off keeps MCP to reading: action tools are not offered and a confirm is refused. `IsReadOnly` still wins when it is on.

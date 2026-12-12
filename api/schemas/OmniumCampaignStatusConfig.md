# OmniumCampaignStatusConfig

Configurable campaign status definition stored in tenant settings.

**Fields:**

- `name`: string, nullable — The name of the status, stored on the campaign.
- `displayName`: string, nullable — The text shown for the status when `TranslateKey` has no translation. Empty shows `Name`.
- `translateKey`: string, nullable — The translation key for the status text. Empty uses `Name` as the key.
- `order`: integer (int32) — The position of the status in the status chain of a campaign. A copied campaign gets the status with the lowest value.
- `isMainFilter`: boolean — Not in use.
- `isActiveStatus`: boolean — Marks the status in which the campaign runs. Omnium uses it only to colour the status badge on the campaign pages.
- `isCompletedStatus`: boolean — Marks the status as completed. Omnium uses it only to colour the status badge on the campaign pages.
- `isArchivedStatus`: boolean — Marks the status as archived. Omnium uses it only to colour the status badge on the campaign pages.
- `isReadOnly`: boolean — Not in use.
- `workflowSteps`: List<[`OmniumOrderWorkflowStep`](OmniumOrderWorkflowStep.md)>, nullable — The workflow steps that run when a campaign gets this status. Only active steps run, and when the campaign has markets, only the steps that are available for its first market.
- `availableSteps`: List<string>, nullable — The names of the statuses that a campaign can move to from this status. Null allows every configured status, and an empty list allows none.
- `enabledForTags`: List<string>, nullable — Not in use.
- `disabledForTags`: List<string>, nullable — Not in use.

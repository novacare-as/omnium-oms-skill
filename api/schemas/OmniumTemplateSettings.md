# OmniumTemplateSettings

Template files for email notifications and printed documents. The tenant has default template settings, and a
market or a market group can have its own.

**Fields:**

- `defaultEmailTemplate`: string, nullable — The template file that Omnium puts the content of email notifications in. The market's value comes first, then the market group's, then the tenant's. When none is set, Omnium uses the template file of the email client settings.
- `customerNoteTemplate`: string, nullable — The template file that Omnium puts the text of order notes, cart notes and customer comments in when it emails them. The market group's value comes first, then the market's, then the tenant's.
- `invoiceTemplate`: string, nullable — The template file that invoice, credit note and receipt PDFs start from. Empty means the built-in template.
- `cartTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates users can print a cart with or attach to an email. The market's list comes first. When it is empty, the tenant's list applies.
- `orderTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates in the Print menu of an order, which users can also attach to an email. The market's list comes first, then the tenant's. When both are empty, the order page offers the built-in order receipt.
- `purchaseOrderTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates users can print a purchase order with or attach to an email. The market's list comes first. When it is empty, the tenant's list applies.
- `projectTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates users can print or sign a project with, or attach to an email. The market's list comes first. When it is empty, the tenant's list applies.
- `productTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates users can print a product with. The market's list comes first. When it is empty, the tenant's list applies.
- `pickListTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates that print a pick list as one document. Only the tenant's list is used.
- `pickListOrdersTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates that print a pick list as one document for each order in it. Only the tenant's list is used.
- `clickAndCollectPickListTemplates`: List<[`OmniumTemplateReferenceSettings`](OmniumTemplateReferenceSettings.md)>, nullable — The templates that print the pick list of a Click and Collect order. The market's list comes first. When it is empty, the tenant's list applies.
- `projectTemplateReferences`: [`OmniumProjectTemplateReferences`](OmniumProjectTemplateReferences.md)

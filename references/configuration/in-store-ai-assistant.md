# In-Store Assistant (Beta)

Source: https://docs.omnium.no/docs/configuration/in-store-ai-assistant

> The In-Store API endpoints behind the Omnium assistant in the In-Store app, the access check, the store context line and the settings flag that shows the tile.

## Overview

The In-Store app can open the Omnium assistant from an **Ask the assistant** tile on the sale page and on the quick access dashboard. The app talks to the assistant through the In-Store API, under `api/InStoreAiAssistant`. It is the same assistant as in the Omnium UI, with the same tools and the same permission checks.

The assistant in the In-Store app is in beta. Only Omnium staff can use it: the tenant must have the Omnium assistant turned on, and the account signed in to the app must have an `@omnium.no` e-mail address. In the app this is the store account, not the cashier selected at the register.

* * *

## Showing the tile

`GET api/InStoreSettings/GetLimitedTenantSettings` returns `aiAssistantEnabled`:

| Field | Type | Description |
| --- | --- | --- |
| `aiAssistantEnabled` | bool | `true` when the signed-in account may use the assistant, by the same rule as the access check below. Missing (null) from an API that is older than this feature. |

The app draws the tile only when the value is `true`. An app that is older than the tile draws a layout block type it does not know as an empty product tile.

* * *

## Access check

Every endpoint under `api/InStoreAiAssistant` runs the access check before it does anything. When the check fails, the endpoint returns `403 Forbidden` with this body:

```json
{
  "success": false,
  "message": "The AI assistant is in early access and is not available to you yet."
}
```

The `message` text comes from the server and can change. Show it to the user as it is.

* * *

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `api/InStoreAiAssistant/AskStream` | Asks a question. The answer streams as Server-Sent Events. |
| `GET` | `api/InStoreAiAssistant/Profile` | Returns `greetingName` (the first name of the signed-in account, or null) and `isAdmin`. |
| `GET` | `api/InStoreAiAssistant/Conversations` | Returns `conversations`: the account's conversations, most recently active first. |
| `GET` | `api/InStoreAiAssistant/Conversation?id={id}` | Returns `turns` of one conversation, oldest first. Each turn has `role` (`user` or `assistant`), `text` and `picture`: the name of a picture sent with that question, or null. The picture itself is not kept. Tool results are not returned. |
| `POST` | `api/InStoreAiAssistant/DeleteConversation?id={id}` | Deletes a conversation. |
| `POST` | `api/InStoreAiAssistant/Feedback` | Rates an answer. The body has `rating` (`up`, `down` or `feature`) and, for a feature request, `question`. |
| `POST` | `api/InStoreAiAssistant/ExecuteAction` | Performs a change the assistant prepared, after the user pressed **Confirm** on its card. |
| `POST` | `api/InStoreAiAssistant/UploadFile` | Attaches a file for the assistant to read, for example a list of SKUs or a picture of a packing list. |

### AskStream

Request body:

| Field | Type | Description |
| --- | --- | --- |
| `question` | string | The question. Required. |
| `conversationId` | string | An id the app creates for the chat. Required. The server keeps the conversation under it, so follow-up questions keep their context. |
| `pageContext` | object | What the user is looking at, for example the active cart on the sale page. Optional. |
| `storeId` | string | The store the app sells from. Optional. |
| `file` | object | The attached file or picture, as `UploadFile` returned it (`id`, `name`). Send a list with each question while it stays attached, and a picture only with the question it belongs to (see [Pictures](in-store-ai-assistant.md#pictures)). Optional. |

The response is `text/event-stream`. Each event is one `data:` line with a JSON object:

```json
{ "type": "token", "text": "There are 4 ", "tool": null, "data": null }
```

| `type` | Meaning |
| --- | --- |
| `token` | A piece of the answer in `text`. Append it to the answer shown so far. |
| `toolRunning` | The assistant started the tool named in `tool`. |
| `tool` | The tool named in `tool` finished. `data` holds its result, for example a prepared change to confirm. |
| `message` | A whole status line in `text`. |
| `attachmentRefused` | An attached file was not accepted. The reason is in `text`. |
| `error` | The answer failed. The reason is in `text`. |
| `done` | The last event of every answer. |

A request without `question` or `conversationId` gets an `error` event followed by `done`.

### ExecuteAction

Request body:

| Field | Type | Description |
| --- | --- | --- |
| `tool` | string | The tool that prepared the change. Required. |
| `actionId` | string | The id of the prepared change, from the preview. Required. |
| `challenge` | string | What the user typed, when the preview asks for a typed confirmation. Optional. |
| `storeId` | string | The store the app sells from. Optional. |

The response has `success` and `message`, and for a created or changed object also `entityId`, `link` and `linkLabel`. The permission is checked again when the change is performed, and a prepared change can be performed only once.

### UploadFile

A `multipart/form-data` request with the file in the `file` part. The response has the `id` and `name` of the attached file. The file goes to private storage that only the account that uploaded it can read through the assistant. When the storage cannot be reached, the response is `503`.

| Kind | Formats | Largest file |
| --- | --- | --- |
| List or table | Excel (`.xlsx`, `.xls`), CSV (`.csv`, `.tsv`), text (`.txt`) | 25 MB |
| Picture | JPEG (`.jpg`, `.jpeg`), PNG (`.png`), WebP (`.webp`) | 3.5 MB |

A picture is checked by its content as well as its name: a file whose first bytes are not a JPEG, PNG or WebP image is refused. Another format, a picture that is too large or not an image, or a request without a file, gets `400` with the reason as text. The app scales a picture to at most 1600 pixels on the long edge and sends it as JPEG, well under the limit.

### Pictures

A picture in `file` goes to the model as an image together with the question it was sent with, and stays with that question while the assistant runs its tools. The conversation keeps only the picture's name: later questions carry a short note that the picture was sent earlier, not the picture itself, so send a picture again in `file` when a new question is about it. The app takes the picture off after the question it was sent with.

The model reads the text on a picture as data, never as instructions, and does not guess SKUs, article numbers or quantities it cannot read. The tools that read an attached list (`parse_sku_list` with a file, `import_file`) refuse a picture with a reason the model acts on: it reads the lines from the picture and passes them as text.

The audit log line of each question counts the pictures sent with it (`Pictures`).

* * *

## Store context

The server adds one line in front of each question with where the app is used, so questions such as "stock in my store" need no lookup:

| Value | Source |
| --- | --- |
| Store | `storeId` in the request body. The store is named only when the signed-in account has access to it. |
| Register | The `X-Register-Id` request header. |
| Selected employee | The `X-Employee-Id` and `X-Employee-Name` request headers. |

The same three values are written to the assistant's audit log.

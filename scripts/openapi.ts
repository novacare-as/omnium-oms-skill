/**
 * Shared knowledge about Omnium's OpenAPI spec: how to fetch it, its types, and
 * where each tag, operation and schema ends up under api/. sync-api.ts writes
 * those files and sync-docs.ts links to them, so both must use these helpers.
 */

import { anchor } from "./markers.ts";

export const SPEC_URL = "https://api.omnium.no/docs/oms/docs.json";
export const SWAGGER_URL = "https://api.omnium.no/documentation";
export const USER_AGENT = "omnium-oms-skill-sync (+https://github.com/novacare-as/omnium-oms-skill)";

// --- OpenAPI types (only the parts the spec uses) ---------------------------

export interface Schema {
  $ref?: string;
  type?: string;
  format?: string;
  description?: string;
  nullable?: boolean;
  deprecated?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  minLength?: number;
  enum?: (string | number)[];
  items?: Schema;
  properties?: Record<string, Schema>;
  additionalProperties?: Schema | boolean;
  required?: string[];
  allOf?: Schema[];
  oneOf?: Schema[];
  anyOf?: Schema[];
  example?: unknown;
}

export interface Parameter {
  name: string;
  in: string;
  description?: string;
  required?: boolean;
  schema?: Schema;
}

export interface Content {
  [mediaType: string]: { schema?: Schema };
}

export interface Operation {
  tags?: string[];
  summary?: string;
  description?: string;
  operationId?: string;
  deprecated?: boolean;
  "x-preview"?: boolean;
  parameters?: Parameter[];
  requestBody?: { description?: string; required?: boolean; content?: Content };
  responses?: Record<string, { description?: string; content?: Content }>;
}

export interface Spec {
  info: { title: string; version: string };
  paths: Record<string, Record<string, Operation>>;
  components: { schemas: Record<string, Schema> };
  tags?: { name: string; description?: string }[];
}

export const METHODS = ["get", "post", "put", "patch", "delete"];

/** Tag used for operations that have none. */
export const UNTAGGED = "Other";

// --- File layout under api/ ---------------------------------------------------

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "Orders | Get" -> area "Orders", file "endpoints/orders/get.md" (relative to api/). */
export function tagFile(tag: string): { area: string; file: string } {
  const [area, ...rest] = tag.split("|").map((s) => s.trim());
  return { area, file: rest.length ? `endpoints/${slug(area)}/${slug(rest.join(" "))}.md` : `endpoints/${slug(area)}.md` };
}

export function schemaFile(name: string): string {
  return `schemas/${name}.md`;
}

/** The heading an endpoint gets in its tag file. */
export function endpointHeading(method: string, path: string): string {
  return `\`${method.toUpperCase()} ${path}\``;
}

// --- Fetching -------------------------------------------------------------------

export async function fetchSpec(): Promise<Spec> {
  for (let attempt = 0; ; attempt++) {
    try {
      const resp = await fetch(SPEC_URL, { headers: { "User-Agent": USER_AGENT }, signal: AbortSignal.timeout(60_000) });
      if (!resp.ok) throw new Error(`${resp.status} for ${SPEC_URL}`);
      return (await resp.json()) as Spec;
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
}

// --- Swagger UI links -------------------------------------------------------------

const SWAGGER_HOSTS = new Set(["api.omnium.no", "apitest.omnium.no"]);

/**
 * Maps Swagger UI links (https://api.omnium.no/documentation/index.html#/...)
 * to the file under api/ that documents the same thing, as a path relative to
 * api/ with an anchor where useful. Returns null for links it can't place, such
 * as the Swagger front page or names that are not in the spec.
 *
 * Fragments Swagger UI uses:
 *   #/<tag>/<operationId>   one operation (swagger-ui makes up "<method>_<path>" ids for operations without one)
 *   #/<tag>                 all operations with that tag
 *   #/model-<Schema>        one schema
 */
export function createSwaggerResolver(spec: Spec): (url: URL) => string | null {
  const operations = new Map<string, { method: string; path: string; tags: string[] }>();
  const usedTags = new Set<string>();
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const method of METHODS) {
      const op = item[method];
      if (!op) continue;
      const tags = op.tags?.length ? op.tags : [UNTAGGED];
      for (const tag of tags) usedTags.add(tag);
      const entry = { method, path, tags };
      if (op.operationId) operations.set(op.operationId, entry);
      // swagger-ui's made-up id: "/api/Inventory/{id}" with GET -> "get_api_Inventory__id_"
      operations.set(`${method}${path.replace(/[^A-Za-z0-9]/g, "_")}`, entry);
    }
  }
  const areas = new Set([...usedTags].map((t) => tagFile(t).area));

  return (url: URL) => {
    if (!SWAGGER_HOSTS.has(url.host) || !url.pathname.startsWith("/documentation")) return null;
    let fragment: string;
    try {
      fragment = decodeURIComponent(url.hash.replace(/^#\/?/, ""));
    } catch {
      return null;
    }
    if (!fragment) return null;
    const [first, second] = fragment.split("/");

    if (first.startsWith("model-")) {
      const name = first.slice("model-".length);
      return name in spec.components.schemas ? schemaFile(name) : null;
    }
    if (second) {
      const op = operations.get(second);
      if (!op) return null;
      const tag = op.tags.includes(first) ? first : op.tags[0];
      return `${tagFile(tag).file}#${anchor(endpointHeading(op.method, op.path))}`;
    }
    if (usedTags.has(first)) return tagFile(first).file;
    if (areas.has(first)) return `_INDEX.md#${anchor(first)}`;
    return null;
  };
}

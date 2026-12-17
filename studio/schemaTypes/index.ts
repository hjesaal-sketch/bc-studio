import { type SchemaTypeDefinition } from "sanity";
import { work } from "./work";
import { journalEntry } from "./journalEntry";
import { exhibition } from "./exhibition";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  work,
  journalEntry,
  exhibition,
  siteSettings,
];
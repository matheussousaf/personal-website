import type { Locale } from "./config";
import { type Dictionary, en } from "./en";
import { pt } from "./pt";

export const dictionaries: Readonly<Record<Locale, Dictionary>> = { en, pt };
export type { Dictionary };
export * from "./config";

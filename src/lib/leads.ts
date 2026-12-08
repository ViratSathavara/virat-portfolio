import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { MongoClient } from "mongodb";
import type { Lead } from "./lead-meta";

/**
 * Lead storage. Server only.
 * - MONGODB_URI set: MongoDB (use this in production).
 * - otherwise, in development or when LEADS_FILE is set: a local JSON file, for testing.
 * - otherwise: no storage; the contact form still sends email.
 */
export type LeadInput = Pick<Lead, "name" | "email" | "intent" | "company" | "role" | "service" | "budget" | "message">;
type Patch = Partial<Pick<Lead, "status" | "notes" | "followUp" | "emailed">>;

type Store = {
  all(): Promise<Lead[]>;
  get(id: string): Promise<Lead | null>;
  add(lead: Lead): Promise<void>;
  update(id: string, patch: Partial<Lead>): Promise<void>;
  remove(id: string): Promise<void>;
};

const globals = globalThis as { leadsClient?: Promise<MongoClient> };

function mongoStore(uri: string): Store {
  const collection = async () => {
    globals.leadsClient ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((error) => {
      globals.leadsClient = undefined; // retry on the next request
      throw error;
    });
    return (await globals.leadsClient).db(process.env.MONGODB_DB || "portfolio").collection<Lead>("leads");
  };
  const hide = { projection: { _id: 0 } };
  return {
    all: async () => (await collection()).find({}, hide).sort({ createdAt: -1 }).limit(2000).toArray(),
    get: async (id) => (await collection()).findOne({ id }, hide),
    add: async (lead) => void (await (await collection()).insertOne({ ...lead })),
    update: async (id, patch) => void (await (await collection()).updateOne({ id }, { $set: patch })),
    remove: async (id) => void (await (await collection()).deleteOne({ id })),
  };
}

function fileStore(path: string): Store {
  const read = async (): Promise<Lead[]> => {
    try {
      return JSON.parse(await readFile(path, "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  };
  const write = async (leads: Lead[]) => {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, JSON.stringify(leads, null, 2));
  };
  return {
    all: async () => (await read()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    get: async (id) => (await read()).find((l) => l.id === id) ?? null,
    add: async (lead) => write([...(await read()), lead]),
    update: async (id, patch) => write((await read()).map((l) => (l.id === id ? { ...l, ...patch } : l))),
    remove: async (id) => write((await read()).filter((l) => l.id !== id)),
  };
}

function store(): Store | null {
  const { MONGODB_URI, LEADS_FILE, NODE_ENV } = process.env;
  if (MONGODB_URI) return mongoStore(MONGODB_URI);
  if (LEADS_FILE) return fileStore(LEADS_FILE);
  if (NODE_ENV !== "production") return fileStore(join(process.cwd(), ".data", "leads.json"));
  return null;
}

export const storageKind = () => (process.env.MONGODB_URI ? "mongodb" : store() ? "file" : "none");

/** Returns the new id, or null when no storage is configured. */
export async function createLead(input: LeadInput): Promise<string | null> {
  const db = store();
  if (!db) return null;
  const now = new Date().toISOString();
  const lead: Lead = { ...input, id: randomUUID(), createdAt: now, updatedAt: now, status: "new", notes: "", followUp: "", emailed: false };
  await db.add(lead);
  return lead.id;
}

export const listLeads = async () => (await store()?.all()) ?? [];
export const getLead = async (id: string) => (await store()?.get(id)) ?? null;
export const updateLead = async (id: string, patch: Patch) => store()?.update(id, { ...patch, updatedAt: new Date().toISOString() });
export const deleteLead = async (id: string) => store()?.remove(id);

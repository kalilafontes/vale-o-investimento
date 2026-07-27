import { createEmptyInput, type SimulationInput } from "@/src/domain/calculator";

export type SavedSimulation = {
  id: string;
  schemaVersion: 2;
  name: string;
  createdAt: string;
  updatedAt: string;
  input: SimulationInput;
};

const DB_NAME = "vale-o-investimento";
const DB_VERSION = 1;
const SIMULATIONS = "simulations";
const DRAFTS = "drafts";
const DRAFT_ID = "current";
export const SIMULATION_LIMIT = 50;

function normalizeInput(input: Partial<SimulationInput>): SimulationInput {
  const empty = createEmptyInput();
  return {
    ...empty,
    ...input,
    initialCosts: { ...empty.initialCosts, ...input.initialCosts },
    desiredPaybackMonths: input.desiredPaybackMonths || "24",
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(SIMULATIONS)) {
        const store = db.createObjectStore(SIMULATIONS, { keyPath: "id" });
        store.createIndex("updatedAt", "updatedAt");
      }
      if (!db.objectStoreNames.contains(DRAFTS)) db.createObjectStore(DRAFTS, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function listSimulations() {
  const db = await openDatabase();
  const values = await requestToPromise(db.transaction(SIMULATIONS).objectStore(SIMULATIONS).getAll()) as Array<Omit<SavedSimulation, "schemaVersion"> & { schemaVersion?: number }>;
  db.close();
  return values
    .map((value) => ({ ...value, schemaVersion: 2 as const, input: normalizeInput(value.input) }))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.id.localeCompare(b.id));
}

export async function saveSimulation(input: SimulationInput, existing?: SavedSimulation) {
  const saved = await listSimulations();
  if (!existing && saved.length >= SIMULATION_LIMIT) throw new Error("SIMULATION_LIMIT");
  const now = new Date().toISOString();
  const name = input.name.trim() || "Simulação sem nome";
  const record: SavedSimulation = {
    id: existing?.id ?? crypto.randomUUID(),
    schemaVersion: 2,
    name,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    input: { ...input, name },
  };
  const db = await openDatabase();
  await requestToPromise(db.transaction(SIMULATIONS, "readwrite").objectStore(SIMULATIONS).put(record));
  db.close();
  await clearDraft();
  return record;
}

export async function deleteSimulation(id: string) {
  const db = await openDatabase();
  await requestToPromise(db.transaction(SIMULATIONS, "readwrite").objectStore(SIMULATIONS).delete(id));
  db.close();
}

export async function duplicateSimulation(simulation: SavedSimulation) {
  const suffix = " (cópia)";
  const base = simulation.name.slice(0, 80 - suffix.length);
  return saveSimulation({ ...simulation.input, name: `${base}${suffix}` });
}

export async function saveDraft(input: SimulationInput) {
  const db = await openDatabase();
  await requestToPromise(db.transaction(DRAFTS, "readwrite").objectStore(DRAFTS).put({
    id: DRAFT_ID,
    schemaVersion: 2,
    updatedAt: new Date().toISOString(),
    input,
  }));
  db.close();
}

export async function loadDraft(): Promise<SimulationInput | null> {
  const db = await openDatabase();
  const draft = await requestToPromise(db.transaction(DRAFTS).objectStore(DRAFTS).get(DRAFT_ID)) as { input: SimulationInput } | undefined;
  db.close();
  return draft?.input ? normalizeInput(draft.input) : null;
}

export async function clearDraft() {
  const db = await openDatabase();
  await requestToPromise(db.transaction(DRAFTS, "readwrite").objectStore(DRAFTS).delete(DRAFT_ID));
  db.close();
}

import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'coffee_kings_assets';
const STORE_NAME = 'images';
const DB_VERSION = 1;

export interface StoredImage {
  id: string;
  fileName: string;
  blob: Blob;
  type: string;
  createdAt: number;
}

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export const imageStorage = {
  async saveImage(id: string, fileName: string, blob: Blob): Promise<string> {
    const db = await getDB();
    const storedImage: StoredImage = {
      id,
      fileName,
      blob,
      type: blob.type,
      createdAt: Date.now(),
    };
    await db.put(STORE_NAME, storedImage);
    return id;
  },

  async getImage(id: string): Promise<StoredImage | undefined> {
    const db = await getDB();
    return db.get(STORE_NAME, id);
  },

  async getImageUrl(id: string): Promise<string | null> {
    const stored = await this.getImage(id);
    if (!stored) return null;
    return URL.createObjectURL(stored.blob);
  },

  async deleteImage(id: string): Promise<void> {
    const db = await getDB();
    await db.delete(STORE_NAME, id);
  },

  async clearAll(): Promise<void> {
    const db = await getDB();
    await db.clear(STORE_NAME);
  }
};

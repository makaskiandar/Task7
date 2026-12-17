import { Client, Account, TablesDB, Storage, ID, Query } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const tablesDB = new TablesDB(client);
export const storage = new Storage(client);
export { ID, Query };

export const DB_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const CATEGORIES_TABLE = import.meta.env.VITE_APPWRITE_CATEGORIES_TABLE_ID;
export const PRODUCTS_TABLE = import.meta.env.VITE_APPWRITE_PRODUCTS_TABLE_ID;
export const ORDERS_TABLE = import.meta.env.VITE_APPWRITE_ORDERS_TABLE_ID;
export const PROFILES_TABLE = import.meta.env.VITE_APPWRITE_PROFILES_TABLE_ID;
export const BUCKET_ID = import.meta.env.VITE_APPWRITE_BUCKET_ID;

// Uploads a file and returns a public URL for it
export async function uploadImage(file) {
  const uploaded = await storage.createFile({
    bucketId: BUCKET_ID,
    fileId: ID.unique(),
    file,
  });
  return String(storage.getFileView({ bucketId: BUCKET_ID, fileId: uploaded.$id }));
}
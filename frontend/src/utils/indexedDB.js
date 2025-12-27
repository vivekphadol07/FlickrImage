import { openDB } from "idb";

export const dbPromise = openDB("flickrDB", 1, {
  upgrade(db) {
    db.createObjectStore("photos");
  },
});

export const savePhotos = async (data) => {
  const db = await dbPromise;
  await db.put("photos", data, "cachedPhotos");
};

export const getPhotos = async () => {
  const db = await dbPromise;
  return db.get("photos", "cachedPhotos");
};

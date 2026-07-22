import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION = "portfolio";
const DOC_ID = "siteData";

export async function getPortfolioData(): Promise<Record<string, unknown> | null> {
  try {
    const docRef = doc(db, COLLECTION, DOC_ID);
    const snapshot = await getDoc(docRef);
    return snapshot.exists() ? snapshot.data() as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

export async function savePortfolioData(data: Record<string, unknown>): Promise<boolean> {
  try {
    const docRef = doc(db, COLLECTION, DOC_ID);
    await setDoc(docRef, data);
    return true;
  } catch {
    return false;
  }
}

export function notifyDataChange() {
  window.dispatchEvent(new Event("portfolio-data-changed"));
}

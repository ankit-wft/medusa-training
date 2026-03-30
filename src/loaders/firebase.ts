import { MedusaContainer } from "@medusajs/framework/types"
import admin from "firebase-admin"

export default async function firebaseLoader(
  container: MedusaContainer
): Promise<void> {
  const logger = container.resolve("logger")

  try {
   
    
    if (!admin.apps.length) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          // Replace escaped newlines in the private key
          privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
        // databaseURL: process.env.FIREBASE_DATABASE_URL, // Optional
      })
      
      logger.info("Successfully initialized Firebase Admin SDK")
    }
  } catch (error) {
    logger.error("Failed to initialize Firebase Admin SDK:", error instanceof Error ? error : new Error(String(error)))
  }
}
"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";

export default function UserSync() {
  const { isLoaded, userId } = useAuth();

  useEffect(() => {
    if (isLoaded && userId) {
      // Sync user data with our database
      fetch("/api/users", {
        method: "POST",
      }).catch((error) => {
        console.error("Error syncing user data:", error);
      });
    }
  }, [isLoaded, userId]);

  return null;
} 
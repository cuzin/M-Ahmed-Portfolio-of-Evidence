import { useQuery } from "@tanstack/react-query";
import type { User } from "@shared/schema";
import { useEffect } from "react";

export function useAuth() {
  const { data: user, isLoading } = useQuery<User | null>({
    queryKey: ["/api/auth/user"],
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
    initialData: () => {
      const cached = localStorage.getItem("auth-user");
      return cached ? JSON.parse(cached) : undefined;
    },
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("auth-user", JSON.stringify(user));
    } else if (user === null) {
      localStorage.removeItem("auth-user");
    }
  }, [user]);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
  };
}

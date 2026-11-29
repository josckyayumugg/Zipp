import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../_lib/supabase";
import * as Notifications from "expo-notifications";

// export async function getCurrentUser() {
//   const { data: session } = await supabase.auth.getSession();
//   if (!session.session) return null;
//   const { data, errorUser } = await supabase.auth.getUser();

//   if (errorUser) {
//     throw errorUser;
//   }

//   return data?.user;
// }

export function useSignUp() {
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (error) {
        throw error;
      }

      return data;
    },
  });
}
export function useSignedUpData() {
  return useQuery({
    queryKey: ["signedUp"],
    queryFn: async () => {
      const { user, error } = await supabase.auth.getUser();
      if (error) {
        throw error;
      }
      return true;
    },
  });
}

export function useGetCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) return null;

      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      return data.user;
    },
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ email, password }) => {
      let { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) {
        throw error;
      }
      return true;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      await queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      await Notifications.cancelScheduledNotificationAsync("dailyWhatsNew");
      if (userId) {
        const { error } = await supabase
          .from("Profiles")
          .update({ pushToken: null })
          .eq("profileId", userId);
      }
      let { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });
}

export function useUpdateUser() {
  return useMutation({
    mutationFn: async (updateData) => {
      let { data, error } = await supabase.auth.updateUser({
        password: updateData.password,
      });
      if (error) {
        throw error;
      }
      return data;
    },
  });
}
export function useUpdateProfile() {
  return useMutation({
    mutationFn: async ({ id, ...dataToUpdate }) => {
      let { data, error } = await supabase
        .from("Profiles")
        .update(dataToUpdate)
        .eq("id", id)
        .select()
        .single();
      if (error) {
        throw error;
      }
      return data;
    },
  });
}

export function useCreateProfile() {
  return useMutation({
    mutationFn: async (data) => {
      let { data: spData, error } = await supabase
        .from("Profiles")
        .insert([
          {
            businessNames: data.businessNames,
            sellerNames: data.ownerNames,
            whatsapp: data.whatsapp,
            businessEmail: data.email,
            tin: data.tin,
            profileId: data.userId,
            website: data.website,
            directions: data.directions,
            phone: data.phone,
          },
        ])
        .select()
        .single();

      if (error) {
        throw error;
      }

      return spData;
    },
  });
}
export function useDeleteAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      // stop the daily notification on this device
      try {
        await Notifications.cancelScheduledNotificationAsync("dailyWhatsNew");
      } catch (e) {}
      // delete all data + the login on the server
      const { data: sessionData } = await supabase.auth.getSession();

      const { error } = await supabase.rpc("delete_my_account");
      if (error) throw error;

      // the user no longer exists on the server, so only clear the local session
      await supabase.auth.signOut({ scope: "local" });
    },

    // onSuccess: () => {
    //   queryClient.clear();
    //   // AppContent reads this key, so this switches to the logged-out stack
    //   queryClient.setQueryData(["authUserAndProfile"], {
    //     user: null,
    //     profile: null,
    //   });
    // },
  });
}

export function useGetCurrentProfile(id) {
  return useQuery({
    queryKey: ["profile", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("Profiles")
        .select("*")
        .eq("profileId", id)
        .abortSignal(AbortSignal.timeout(5000))
        .maybeSingle();

      if (error) {
        throw error;
      }

      return data || {};
    },
    enabled: !!id,
  });
}

export function useGetAuthUserAndProfile() {
  return useQuery({
    queryKey: ["authUserAndProfile"],
    queryFn: async () => {
      // 1. Get Session
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!sessionData.session) {
        return { user: null, profile: null };
      }

      // 2. Get User
      const { data: userData, error: userError } =
        await supabase.auth.getUser();
      if (userError) throw userError;
      const user = userData.user;

      if (!user) {
        return { user: null, profile: null };
      }

      // 3. Get Profile linked to User
      const { data: profile, error: profileError } = await supabase
        .from("Profiles")
        .select("*")
        .eq("profileId", user.id)
        .abortSignal(AbortSignal.timeout(5000))
        .maybeSingle();

      if (profileError) throw profileError;

      return { user, profile };
    },
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useConfirm() {
  return useMutation({
    mutationFn: async ({ email, token }) => {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: token,
        type: "email",
      });
      if (error) {
        throw error;
      }
      return data;
    },
  });
}
export function useConfirmPassword() {
  return useMutation({
    mutationFn: async ({ email, token }) => {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: token,
        type: "recovery",
      });
      if (error) {
        throw error;
      }
      return data;
    },
  });
}
export function useRequireToken() {
  return useMutation({
    mutationFn: async ({ email }) => {
      try {
        const { error, data } =
          await supabase.auth.resetPasswordForEmail(email);

        if (error) {
          throw error;
        }
        return data;
      } catch (error) {
        throw error;
      }
    },
  });
}
export function useResendToken() {
  return useMutation({
    mutationFn: async ({ email, type = "signup" }) => {
      if (!email) throw new Error("Email is missing. Please sign up again.");

      const { error } = await supabase.auth.resend({
        type, // "signup" for a new account
        email: email.trim().toLowerCase(),
      });
      if (error) throw error;
      return true;
    },
  });
}

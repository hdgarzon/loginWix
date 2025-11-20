// Librarys
import { useMutation } from "@tanstack/react-query";

// Utils
import login from "./login";

const LOGIN_WIX_MEMBER_KEY = "login-wix-member";

/**
 * Hook for login Wix member
 * @param {object} params Params
 */
export default function useLogin(params) {
  const mutation = useMutation({
    mutationFn: login,
    mutationKey: LOGIN_WIX_MEMBER_KEY,
    onSuccess: params?.onSuccess,
    onError: params?.onError,
  });

  return {
    login: mutation.mutateAsync,
    isLogging: mutation.isLoading,
  };
}

// Librarys
import { yupResolver } from "@hookform/resolvers/yup";

// Hooks
import useLogin from "hooks/useLogin";
import { useForm } from "react-hook-form";
import { useMemo, useCallback } from "react";

// Utils
import isValidObject from "utils/isValidObject";

// Constants
import schema from "./schema";
import { DEFAULT_VALUES } from "./constants";

/**
 * Hook for implements logic LoginForm component
 */
export default function useLoginForm() {
  const {
    formState: { errors, isValid },
    ...formData
  } = useForm({
    mode: "all",
    resolver: yupResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  const { login, isLogging } = useLogin({
    // Handle error response at login
    onError: (apiResponse) => {
      console.error("Error to login", apiResponse);
    },

    // Handle success response at login
    onSuccess: (apiResponse) => {
      console.log("Success at login", apiResponse);
    },
  });

  // Check if submit button is disabled
  const isDisabledSubmitButton = useMemo(() => {
    return !isValid || isValidObject(errors);
  }, [errors, isValid]);

  // Submit event in Login form
  const submit = useCallback(
    (formValues) => {
      login(formValues);
    },
    [login]
  );

  return {
    ...formData,

    submit: submit,
    isLogging: isLogging,
    isDisabledSubmitButton: isDisabledSubmitButton,
  };
}

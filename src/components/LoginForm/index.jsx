// Components
import Button from "components/Button";

// Hooks
import useLoginForm from "./useLoginForm";

export default function LoginForm() {
  const { submit, register, handleSubmit, isLogging, isDisabledSubmitButton } =
    useLoginForm();

  const emailField = register("email");
  const passwordField = register("password");

  return (
    <form
      noValidate
      onSubmit={handleSubmit(submit)}
      className="login-form d-flex flex-column row-gap-2 p-4 mx-auto"
    >
      <h6 className="title mb-3 text-center fw-semibold">Wix Form</h6>
      <h6 className="subtitle mb-1 fw-semibold">Email</h6>

      <input
        ref={emailField.ref}
        name={emailField.name}
        onChange={emailField.onChange}
        placeholder="Your email"
        type="email"
      />

      <h6 className="subtitle mb-1 fw-semibold mt-3">Password</h6>

      <input
        ref={passwordField.ref}
        name={passwordField.name}
        onChange={passwordField.onChange}
        placeholder="Your password"
        type="password"
      />

      <Button
        type="submit"
        title="Submit"
        className="btn-submit mt-3 d-block w-100 fw-medium"
        disabled={isDisabledSubmitButton}
        isLoading={isLogging}
      />
    </form>
  );
}

// Librarys
import { QueryClient, QueryClientProvider } from "react-query";

// Components
import LoginForm from "./components/LoginForm";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LoginForm />
    </QueryClientProvider>
  );
}

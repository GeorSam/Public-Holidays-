import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Holidays from "./Holidays";
const queryClient = new QueryClient();

function App() {
  return (
    <div>
      <QueryClientProvider client={queryClient}>
        <Holidays />
      </QueryClientProvider>
    </div>
  );
}

export default App;


import DashboardLayout from "./layouts/DashboardLayout";
import { AppProvider } from "./context/AppContext";

function App() {
  return (
    <AppProvider>
      <DashboardLayout />
    </AppProvider>
  );
}

export default App;

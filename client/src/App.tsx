import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import ChatPage from "@/pages/ChatPage";
import DashboardPage from "@/pages/DashboardPage";
import LeadsPage from "@/pages/LeadsPage";
import ValidatorPage from "@/pages/ValidatorPage";
import PricingPage from "@/pages/PricingPage";
import NotificationsPage from "@/pages/NotificationsPage";
import SettingsPage from "@/pages/SettingsPage";
import PitchPage from "@/pages/PitchPage";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "row", overflow: "hidden", backgroundColor: "#FAFAF8" }}>
      <div style={{ width: 220, flexShrink: 0 }}>
        <Sidebar />
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar />
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div
            key={location}
            style={{ height: "100%", animation: "pageIn 0.18s ease both" }}
          >
            <Switch>
              <Route path="/" component={ChatPage} />
              <Route path="/dashboard" component={DashboardPage} />
              <Route path="/leads" component={LeadsPage} />
              <Route path="/validator" component={ValidatorPage} />
              <Route path="/pricing" component={PricingPage} />
              <Route path="/notifications" component={NotificationsPage} />
              <Route path="/settings" component={SettingsPage} />
              <Route path="/pitch" component={PitchPage} />
              <Route component={NotFound} />
            </Switch>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

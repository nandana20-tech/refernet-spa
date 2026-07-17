import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ReferNetProvider } from "./contexts/ReferNetContext";
import Landing from "./pages/Landing";
import ProfileBuilder from "./pages/ProfileBuilder";
import Matches from "./pages/Matches";
import Dashboard from "./pages/Dashboard";
import StudentTracker from "./pages/StudentTracker";
import AlumniTracker from "./pages/AlumniTracker";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/profile" component={ProfileBuilder} />
      <Route path="/matches" component={Matches} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/alumni-dashboard" component={Dashboard} />
      <Route path="/student-tracker" component={StudentTracker} />
      <Route path="/alumni-tracker" component={AlumniTracker} />
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <ReferNetProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ReferNetProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AppStateProvider } from "./context/AppStateContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import TopicDetail from "./pages/TopicDetail";
import Links from "./pages/Links";

function RequireAuth({ children }: { children: React.ReactElement }) {
  const { email } = useAuth();
  if (!email) return <Navigate to="/login" replace />;
  return children;
}

function AppRoutes() {
  const { email } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={email ? <Navigate to="/" replace /> : <Login />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route
        path="/topic/:topicId"
        element={
          <RequireAuth>
            <TopicDetail />
          </RequireAuth>
        }
      />
      <Route
        path="/links"
        element={
          <RequireAuth>
            <Links />
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppStateProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </AppStateProvider>
    </AuthProvider>
  );
}

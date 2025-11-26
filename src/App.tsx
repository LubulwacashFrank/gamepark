import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import Explore from "./pages/Explore";
import Index from "./pages/Index";
import Parks from "./pages/Parks";
import Animals from "./pages/Animals";
import Tourists from "./pages/Tourists";
import Bookings from "./pages/Bookings";
import Guides from "./pages/Guides";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Wildlife from "./pages/public/Wildlife";
import PublicParks from "./pages/public/PublicParks";
import Gallery from "./pages/public/Gallery";

const queryClient = new QueryClient();

// Simple auth check (replace with proper auth context later)
const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true';
};

// Protected route component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  return isAuthenticated() ? <Layout>{children}</Layout> : <Navigate to="/login" replace />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Explore />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/wildlife" element={<Wildlife />} />
          <Route path="/parks" element={<PublicParks />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/login" element={<Login />} />

          {/* Protected admin routes */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <Index />
            </ProtectedRoute>
          } />
          <Route path="/admin/parks" element={
            <ProtectedRoute>
              <Parks />
            </ProtectedRoute>
          } />
          <Route path="/admin/animals" element={
            <ProtectedRoute>
              <Animals />
            </ProtectedRoute>
          } />
          <Route path="/admin/tourists" element={
            <ProtectedRoute>
              <Tourists />
            </ProtectedRoute>
          } />
          <Route path="/admin/bookings" element={
            <ProtectedRoute>
              <Bookings />
            </ProtectedRoute>
          } />
          <Route path="/admin/guides" element={
            <ProtectedRoute>
              <Guides />
            </ProtectedRoute>
          } />

          {/* Redirect old routes to new admin routes */}
          <Route path="/parks" element={<Navigate to="/admin/parks" replace />} />
          <Route path="/animals" element={<Navigate to="/admin/animals" replace />} />
          <Route path="/tourists" element={<Navigate to="/admin/tourists" replace />} />
          <Route path="/bookings" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="/guides" element={<Navigate to="/admin/guides" replace />} />
          <Route path="/index" element={<Navigate to="/admin" replace />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
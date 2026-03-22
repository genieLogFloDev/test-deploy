import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SessionProvider } from "@/context/SessionContext";
import SessionManager from "@/components/SessionManager";
import RouteGuard from "@/components/RouteGuard";
import RoleBasedRedirect from "@/components/RoleBasedRedirect";
import Index from "./pages/Index.tsx";
import Account from "./pages/Account.tsx";
import Gallery from "./pages/Gallery.tsx";
import Blog from "./pages/Blog.tsx";
import Search from "./pages/Search.tsx";
import Map from "./pages/Map.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import ClientDashboard from "./pages/ClientDashboard.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SessionProvider>
      <BrowserRouter>
        <SessionManager>
          <RouteGuard>
            <RoleBasedRedirect>
              <TooltipProvider>
                <Toaster />
                <Sonner />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/map" element={<Map />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/dashboard" element={<ClientDashboard />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </TooltipProvider>
            </RoleBasedRedirect>
          </RouteGuard>
        </SessionManager>
      </BrowserRouter>
    </SessionProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Materials from "./pages/Materials";
import ProjectRequest from "./pages/ProjectRequest";
import Ceilings from "./pages/services/Ceilings";
import Cupboards from "./pages/services/Cupboards";
import WallPanels from "./pages/services/WallPanels";
import Furniture from "./pages/services/Furniture";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/project-request" element={<ProjectRequest />} />
          <Route path="/services/ceilings" element={<Ceilings />} />
          <Route path="/services/cupboards" element={<Cupboards />} />
          <Route path="/services/wall-panels" element={<WallPanels />} />
          <Route path="/services/furniture" element={<Furniture />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

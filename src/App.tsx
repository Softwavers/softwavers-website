import { Box } from "@chakra-ui/react";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { ContactSection } from "./sections/ContactSection";
import { ExtrasSection } from "./sections/ExtrasSection";
import { HeroSection } from "./sections/HeroSection";
import { MethodSection } from "./sections/MethodSection";
import { ServicesSection } from "./sections/ServicesSection";
import { WorkSection } from "./sections/WorkSection";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  if (window.location.pathname !== "/") return <NotFoundPage />;

  return (
    <Box minH="100vh" bg="page" color="text">
      <SiteHeader />
      <Box as="main">
        <HeroSection />
        <ServicesSection />
        <MethodSection />
        <ExtrasSection />
        <WorkSection />
        <ContactSection />
      </Box>
      <SiteFooter />
    </Box>
  );
}

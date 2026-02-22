"use client";

import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Bot,
  Camera,
  Siren,
  ScanEye,
  Trophy,
  Leaf,
  LayoutDashboard,
  Menu,
  Search,
  Mic,
  Globe,
  User,
  Home,
  Map,
} from "lucide-react";
import AiTravelAssistant from "@/components/features/ai-travel-assistant";
import ImageRecognition from "@/components/features/image-recognition";
import EmergencySos from "@/components/features/emergency-sos";
import ArTourGuide from "@/components/features/ar-tour-guide";
import BharatQuest from "@/components/features/bharat-quest";
import EcoTravelScore from "@/components/features/eco-travel-score";
import DashboardHome from "@/components/features/dashboard-home";
import StatePage from "@/components/features/state-page";
import { Button } from "../ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { State, allLocations } from "@/lib/states-data";

type Feature =
  | "ai-assistant"
  | "image-recognition"
  | "emergency-sos"
  | "ar-guide"
  | "bharat-quest"
  | "eco-score";
  
type View = "dashboard" | "state" | Feature;

const appFeatures = [
  { id: "ai-assistant", label: "Bharat AI", icon: Bot, component: <AiTravelAssistant /> },
  { id: "image-recognition", label: "Vision AI", icon: Camera, component: <ImageRecognition /> },
  { id: "ar-guide", label: "AR Guide", icon: ScanEye, component: <ArTourGuide /> },
  { id: "bharat-quest", label: "Bharat Quest", icon: Trophy, component: <BharatQuest /> },
  { id: "eco-score", label: "Eco Score", icon: Leaf, component: <EcoTravelScore /> },
  { id: "emergency-sos", label: "SOS", icon: Siren, component: <EmergencySos /> },
];

export function MainLayout() {
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [activeState, setActiveState] = useState<State | null>(null);
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleStateSelect = (state: State) => {
    setActiveState(state);
    setActiveView("state");
    if (isMobile) setMobileMenuOpen(false);
  }

  const handleFeatureSelect = (feature: Feature | string) => {
    setActiveView(feature as View);
    setActiveState(null);
    if (isMobile) setMobileMenuOpen(false);
  }
  
  const handleHomeSelect = () => {
    setActiveView("dashboard");
    setActiveState(null);
    if (isMobile) setMobileMenuOpen(false);
  }

  const renderView = () => {
    if (activeView === 'dashboard') {
      return <DashboardHome setActiveFeature={handleFeatureSelect} />;
    }
    if (activeView === 'state' && activeState) {
      return <StatePage state={activeState} onBack={handleHomeSelect} />;
    }
    const feature = appFeatures.find(f => f.id === activeView);
    return feature ? feature.component : <DashboardHome setActiveFeature={handleFeatureSelect} />;
  };

  const locationsByLetter = allLocations.reduce((acc, location) => {
    const firstLetter = location.name.charAt(0).toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(location);
    return acc;
  }, {} as Record<string, State[]>);

  const letters = Object.keys(locationsByLetter).sort();

  const NavMenu = () => (
    <>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={handleHomeSelect}
            isActive={activeView === "dashboard"}
            tooltip={{ children: "Home", side: "right", align: "center" }}
          >
            <Home />
            <span>Home</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      
      <SidebarGroup>
        <SidebarGroupLabel>States &amp; UTs</SidebarGroupLabel>
        <SidebarGroupContent>
          <Accordion
            type="multiple"
            defaultValue={letters}
            className="w-full"
          >
            {letters.map((letter) => (
              <AccordionItem value={letter} key={letter} className="border-none">
                <AccordionTrigger className="py-1 px-2 text-xs font-semibold text-sidebar-foreground/70 hover:no-underline justify-start group-data-[collapsible=icon]:hidden">
                  <span>{letter}</span>
                </AccordionTrigger>
                <AccordionContent className="group-data-[collapsible=icon]:hidden">
                  <SidebarMenu className="pl-3">
                    {locationsByLetter[letter].map((location) => (
                      <SidebarMenuItem key={location.code}>
                        <SidebarMenuButton
                          onClick={() => handleStateSelect(location)}
                          isActive={activeState?.code === location.code}
                          tooltip={{
                            children: location.name,
                            side: "right",
                            align: "center",
                          }}
                          size="sm"
                          className="h-7 font-normal"
                        >
                          <span>{location.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );

  const HeaderContent = () => (
    <>
      <div className="flex items-center gap-2">
        {isMobile && <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </Button>}
        <div className="font-headline text-xl font-bold">
          <span className="text-primary">BHARAT</span>
          <span> DARSHAN</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon"><Search /></Button>
        <Button variant="ghost" size="icon"><Mic /></Button>
        <Button variant="ghost" size="icon"><Globe /></Button>
        <Button variant="ghost" size="icon"><User /></Button>
      </div>
    </>
  )

  return (
    <SidebarProvider defaultOpen={!isMobile} open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <HeaderContent/>
        </header>
        <div className="flex flex-1">
          <Sidebar variant="sidebar" collapsible={isMobile ? "offcanvas" : "icon"}>
            <SidebarHeader className="h-16 items-center justify-center font-headline text-lg group-data-[collapsible=icon]:hidden">
                <Map className="text-primary mr-2"/> Explore India
            </SidebarHeader>
            <SidebarContent>
              <NavMenu />
            </SidebarContent>
          </Sidebar>
          <SidebarInset className="flex flex-col">
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
              {renderView()}
            </main>
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}

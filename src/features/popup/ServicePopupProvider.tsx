"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { serviceMap } from "@/data/services/loadServices";
import { ServicePopup } from "@/features/popup/ServicePopup";

interface ServicePopupContextValue {
  openService: (serviceId: string) => void;
  closeService: () => void;
}

const ServicePopupContext = createContext<ServicePopupContextValue | null>(null);

export function ServicePopupProvider({ children }: { children: React.ReactNode }) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const closeService = useCallback(() => {
    setActiveServiceId(null);
  }, []);

  const openService = useCallback((serviceId: string) => {
    setActiveServiceId(serviceId);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeService();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeService]);

  const contextValue = useMemo(
    () => ({
      openService,
      closeService,
    }),
    [closeService, openService],
  );

  const activeService = activeServiceId ? serviceMap.get(activeServiceId) : null;

  return (
    <ServicePopupContext.Provider value={contextValue}>
      {children}
      {activeService ? (
        <ServicePopup key={activeService.id} service={activeService} onClose={closeService} />
      ) : null}
    </ServicePopupContext.Provider>
  );
}

export function useServicePopup() {
  const context = useContext(ServicePopupContext);

  if (!context) {
    throw new Error("useServicePopup must be used within ServicePopupProvider");
  }

  return context;
}

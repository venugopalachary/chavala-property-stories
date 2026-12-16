import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EnquiryForm } from "./EnquiryForm";

interface EnquiryContextValue {
  open: (project?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [project, setProject] = useState("");
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((p?: string) => {
    setProject(p ?? "");
    setFormKey((k) => k + 1);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-3xl font-normal">
              {project ? `Enquire about ${project}` : "Let's talk about your space"}
            </DialogTitle>
            <DialogDescription>
              Share your details and our team will call you back.
            </DialogDescription>
          </DialogHeader>
          <EnquiryForm key={formKey} idPrefix="dialog" project={project} compact />
        </DialogContent>
      </Dialog>
    </EnquiryContext.Provider>
  );
}

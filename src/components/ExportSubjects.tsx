import { useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getFirestoreDb } from "@/integrations/firebase/config";
import { buildCatalogue } from "@/lib/public-subjects";

/** Admin tool: downloads the data file behind the public /notes pages. */
export function ExportSubjects() {
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  const exportList = async () => {
    setBusy(true);
    try {
      const snapshot = await getDocs(collection(getFirestoreDb(), "resources"));
      const catalogue = buildCatalogue(snapshot.docs.map((d) => d.data()));
      const href = URL.createObjectURL(new Blob([JSON.stringify(catalogue, null, 2)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = href;
      link.download = "public-subjects.json";
      link.click();
      URL.revokeObjectURL(href);
      toast({ title: "Subject list exported", description: `${catalogue.length} subjects from ${snapshot.size} files.` });
    } catch {
      toast({ title: "Export failed", description: "Please log in again and retry.", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="surface mt-6 p-5">
      <p className="font-semibold">Public subject pages</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Download subject names and file titles (no file links). Then run node scripts/import-subjects.mjs on the file and deploy.
      </p>
      <Button type="button" variant="outline" className="mt-3" onClick={exportList} disabled={busy}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        Export subject list
      </Button>
    </div>
  );
}

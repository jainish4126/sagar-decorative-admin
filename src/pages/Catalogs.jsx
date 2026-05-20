import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Download, Pencil, Trash2, Upload, FileText, Calendar, HardDrive, Search } from "lucide-react";
import { catalogs, categories } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { format } from "date-fns";

export default function Catalogs() {
  const [showUpload, setShowUpload] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = catalogs.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="PDF Catalogs"
        description="Manage downloadable product catalogs for your customers."
        actions={
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowUpload(true)}>
            <Plus className="w-4 h-4 mr-2" /> Upload Catalog
          </Button>
        }
      />

      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search catalogs..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 bg-card" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(catalog => (
          <Card key={catalog.id} className="border-0 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
            <div className="h-40 bg-muted relative">
              <img src={catalog.thumbnail} alt={catalog.name} className="w-full h-full object-cover" />
              <Badge
                variant="outline"
                className={`absolute top-3 right-3 ${
                  catalog.status === "active"
                    ? "bg-emerald-500/90 text-white border-0"
                    : "bg-muted-foreground/80 text-white border-0"
                }`}
              >
                {catalog.status}
              </Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm">{catalog.name}</h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{catalog.description}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {catalog.category}</span>
                <span className="flex items-center gap-1"><HardDrive className="w-3 h-3" /> {catalog.size}</span>
              </div>
              <div className="flex items-center gap-1 mt-3 pt-3 border-t">
                <span className="text-xs text-muted-foreground flex items-center gap-1 flex-1">
                  <Calendar className="w-3 h-3" /> {format(new Date(catalog.uploadDate), "MMM d, yyyy")}
                </span>
                <Button variant="ghost" size="icon" className="h-7 w-7"><Download className="w-3.5 h-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7"><Pencil className="w-3.5 h-3.5" /></Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showUpload} onOpenChange={setShowUpload}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Upload New Catalog</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Catalog Name</Label>
              <Input placeholder="e.g. Premium Plywood Catalog" />
            </div>
            <div className="space-y-2">
              <Label>Category</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Products</SelectItem>
                  {categories.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Brief description of this catalog..." />
            </div>
            <div className="space-y-2">
              <Label>PDF File</Label>
              <button className="w-full h-28 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Upload className="w-6 h-6 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Drag & drop or browse</span>
                <span className="text-[10px] text-muted-foreground">Max 20 MB · PDF only</span>
              </button>
            </div>
            <div className="space-y-2">
              <Label>Thumbnail Image</Label>
              <button className="w-full h-20 border-2 border-dashed rounded-xl flex items-center justify-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                <Upload className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Upload thumbnail</span>
              </button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUpload(false)}>Cancel</Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowUpload(false)}>Upload Catalog</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Plus, Search, Pencil, Trash2, Upload, Image as ImageIcon } from "lucide-react";
import { galleryImages, galleryFolders } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";

export default function Gallery() {
  const [activeFolder, setActiveFolder] = useState("All Images");
  const [search, setSearch] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [preview, setPreview] = useState(null);

  const filtered = galleryImages.filter(img => {
    const matchFolder = activeFolder === "All Images" || img.folder === activeFolder;
    const matchSearch = img.alt.toLowerCase().includes(search.toLowerCase()) || img.caption.toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  return (
    <div>
      <PageHeader
        title="Image Gallery"
        description={`${galleryImages.length} images across ${galleryFolders.length - 1} folders`}
        actions={
          <Button className="bg-primary hover:bg-primary/90" onClick={() => setShowUpload(true)}>
            <Plus className="w-4 h-4 mr-2" /> Upload Images
          </Button>
        }
      />

      {/* Folders */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {galleryFolders.map(folder => (
          <button
            key={folder}
            onClick={() => setActiveFolder(folder)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeFolder === folder
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-card text-muted-foreground hover:text-foreground border border-border"
            }`}
          >
            {folder}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search images..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10 bg-card" />
        </div>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(img => (
          <div key={img.id} className="group relative aspect-square rounded-xl overflow-hidden bg-muted cursor-pointer" onClick={() => setPreview(img)}>
            <img src={img.url} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-sm font-medium truncate">{img.caption}</p>
                <p className="text-white/70 text-xs">{img.folder}</p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <button className="w-7 h-7 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/40 transition-colors" onClick={e => { e.stopPropagation(); }}>
                  <Pencil className="w-3.5 h-3.5 text-white" />
                </button>
                <button className="w-7 h-7 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-red-500/80 transition-colors" onClick={e => { e.stopPropagation(); }}>
                  <Trash2 className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <ImageIcon className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No images found</p>
        </div>
      )}

      {/* Preview Dialog */}
      <Dialog open={!!preview} onOpenChange={() => setPreview(null)}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden">
          {preview && (
            <>
              <img src={preview.url} alt={preview.alt} className="w-full max-h-[60vh] object-contain bg-black" />
              <div className="p-4">
                <h3 className="font-semibold">{preview.caption}</h3>
                <p className="text-sm text-muted-foreground mt-1">{preview.alt} · {preview.folder}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Dialog */}
      <Dialog open={showUpload} onOpenChange={setShowUpload}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Upload Images</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <button className="w-full h-40 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Drag & drop images here</p>
                <p className="text-xs text-muted-foreground mt-1">or click to browse · Max 10 images · JPG, PNG, WebP · 5MB each</p>
              </div>
            </button>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowUpload(false)}>Cancel</Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={() => setShowUpload(false)}>Upload</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
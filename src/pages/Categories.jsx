import React, { useMemo, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Pencil, Plus, Search, Trash2, Upload } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { categories as mockCategories } from "@/lib/mockData";

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
const EMPTY_FORM = {
  name: "",
  description: "",
  status: "active",
  imageBase64: "",
  imagePreview: "",
  imageName: "",
};

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Unable to read the selected image."));
    reader.readAsDataURL(file);
  });

export default function Categories() {
  const { toast } = useToast();
  const imageInputRef = useRef(null);
  const [categories, setCategories] = useState(mockCategories);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogMode, setDialogMode] = useState("create");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [formState, setFormState] = useState(EMPTY_FORM);

  const filteredCategories = useMemo(() =>
    categories.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
    ), [categories, search]);

  function resetAndCloseDialog() {
    setShowDialog(false);
    setDialogMode("create");
    setSelectedCategory(null);
    setFormState(EMPTY_FORM);
  }

  const openCreateDialog = () => {
    setDialogMode("create");
    setSelectedCategory(null);
    setFormState(EMPTY_FORM);
    setShowDialog(true);
  };

  const openEditDialog = (category) => {
    setDialogMode("edit");
    setSelectedCategory(category);
    setFormState({
      name: category.name,
      description: category.description,
      status: category.status || "active",
      imageBase64: "",
      imagePreview: category.image,
      imageName: "",
    });
    setShowDialog(true);
  };

  const handleDialogOpenChange = (open) => {
    if (!open) {
      resetAndCloseDialog();
      return;
    }
    setShowDialog(true);
  };

  const handleImageSelection = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast({ title: "Unsupported image", description: "Please upload a JPG, PNG, WEBP, or GIF image.", variant: "destructive" });
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      toast({ title: "Image too large", description: "Please upload an image smaller than 5MB.", variant: "destructive" });
      return;
    }

    try {
      const imageBase64 = await fileToDataUrl(file);
      setFormState((cur) => ({ ...cur, imageBase64: String(imageBase64), imagePreview: String(imageBase64), imageName: file.name }));
    } catch (err) {
      toast({ title: "Unable to read image", description: err?.message || "Please try another file.", variant: "destructive" });
    }
  };

  const handleSubmit = () => {
    const name = formState.name.trim();
    const description = formState.description.trim();

    if (!name) {
      toast({ title: "Category name is required", description: "Please enter a category name before saving.", variant: "destructive" });
      return;
    }

    if (!description) {
      toast({ title: "Description is required", description: "Please add a short category description.", variant: "destructive" });
      return;
    }

    if (dialogMode === "create" && !formState.imageBase64) {
      toast({ title: "Category image is required", description: "Please upload an image before saving the category.", variant: "destructive" });
      return;
    }

    if (dialogMode === "edit" && selectedCategory) {
      // Update in local state
      setCategories((prev) =>
        prev.map((c) =>
          c.id === selectedCategory.id
            ? { ...c, name, description, status: formState.status, image: formState.imagePreview }
            : c
        )
      );
      toast({ title: "Category updated", description: "Your category changes have been saved." });
    } else {
      // Create in local state
      const newCategory = {
        id: Date.now(),
        name,
        description,
        status: formState.status,
        image: formState.imagePreview,
        productCount: 0,
      };
      setCategories((prev) => [...prev, newCategory]);
      toast({ title: "Category created", description: "The new category has been saved successfully." });
    }

    resetAndCloseDialog();
  };

  const handleDelete = () => {
    if (!categoryToDelete) return;
    setCategories((prev) => prev.filter((c) => c.id !== categoryToDelete.id));
    toast({ title: "Category deleted", description: "The category has been removed successfully." });
    setCategoryToDelete(null);
  };

  return (
    <div>
      <PageHeader
        title="Product Categories"
        description="Organize your products into categories for easy navigation and keep images in sync with the admin flow."
        actions={
          <Button className="bg-primary hover:bg-primary/90" onClick={openCreateDialog}>
            <Plus className="w-4 h-4 mr-2" /> Add Category
          </Button>
        }
      />

      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filteredCategories.map((cat) => (
          <Card key={cat.id} className="border-0 shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <img src={cat.image} alt={cat.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{cat.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {cat.productCount} {cat.productCount === 1 ? "product" : "products"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{cat.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge
                    variant="outline"
                    className={
                      cat.status === "active"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-200"
                        : "bg-slate-500/10 text-slate-600 border-slate-200"
                    }
                  >
                    {cat.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEditDialog(cat)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => setCategoryToDelete(cat)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No categories found
        </div>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={handleDialogOpenChange}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-display">
              {dialogMode === "edit" ? "Edit Category" : "Add New Category"}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === "edit"
                ? "Update the category details below. If you keep the current image, it will stay unchanged."
                : "Create a new category with a name, description, status, and cover image."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input
                placeholder="e.g. Premium Plywood"
                value={formState.name}
                onChange={(e) => setFormState((c) => ({ ...c, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Brief description of this category..."
                value={formState.description}
                onChange={(e) => setFormState((c) => ({ ...c, description: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={formState.status}
                onValueChange={(v) => setFormState((c) => ({ ...c, status: v }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Category Image</Label>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
                className="hidden"
                onChange={handleImageSelection}
              />
              <button
                type="button"
                className="w-full border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                onClick={() => imageInputRef.current?.click()}
              >
                {formState.imagePreview ? (
                  <img
                    src={formState.imagePreview}
                    alt="Category preview"
                    className="w-full max-h-56 rounded-lg object-cover"
                  />
                ) : (
                  <div className="h-32 w-full rounded-lg bg-muted/50 flex flex-col items-center justify-center gap-2">
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Click to upload</span>
                  </div>
                )}
                <div className="text-center">
                  <p className="text-sm font-medium">
                    {formState.imageName || (dialogMode === "edit" ? "Choose a new image" : "Upload category image")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    JPG, PNG, WEBP, or GIF up to 5MB
                  </p>
                </div>
              </button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={resetAndCloseDialog}>
              Cancel
            </Button>
            <Button className="bg-primary hover:bg-primary/90" onClick={handleSubmit}>
              {dialogMode === "edit" ? "Update Category" : "Save Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={Boolean(categoryToDelete)}
        onOpenChange={(open) => {
          if (!open) setCategoryToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete category?</AlertDialogTitle>
            <AlertDialogDescription>
              {categoryToDelete
                ? `This will permanently remove "${categoryToDelete.name}". Categories linked to products cannot be deleted until those products are reassigned.`
                : "This action cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

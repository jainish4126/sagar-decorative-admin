import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, X, Upload, Save } from "lucide-react";
import { categories } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

export default function ProductForm() {
  const { toast } = useToast();
  const [specs, setSpecs] = useState([{ key: "Thickness", value: "19mm" }, { key: "Grade", value: "Marine Grade (BWP)" }]);
  const [features, setFeatures] = useState(["Moisture Resistant", "High Strength & Durability"]);
  const [price, setPrice] = useState("");
  const [newFeature, setNewFeature] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    if (!selectedCategory && categories.length > 0) {
      setSelectedCategory(categories[0].name);
    }
  }, [selectedCategory]);

  const handleSave = () => {
    const priceSummary = price.trim() || "No price added yet";

    toast({
      title: "Product Saved",
      description: `The product has been saved successfully. Price: ${priceSummary}`,
    });
  };

  return (
    <div>
      <PageHeader
        title="Add New Product"
        description="Fill in the details to add a new product to your catalog."
        actions={
          <Link to="/products">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
            </Button>
          </Link>
        }
      />

      <div className="space-y-4">
        <div className="space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Product Name</Label>
                  <Input placeholder="e.g. Premium Plywood 710" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                      {categories.map(c => <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Brand</Label>
                  <Input placeholder="e.g. CenturyBWP" />
                </div>
                <div className="space-y-2">
                  <Label>Price</Label>
                  <Input
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    placeholder="e.g. Rs.1200 per piece, Rs.80/sqft, On Request"
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground -mt-1">
                You can type any format like per piece, per sqft, per sheet, per box, etc.
              </p>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Describe the product features, quality and usage..." className="min-h-[100px]" />
              </div>
            </CardContent>
          </Card>

          {/* Specifications */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Specifications</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setSpecs([...specs, { key: "", value: "" }])}>
                  <Plus className="w-3 h-3 mr-1" /> Add Spec
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Input value={spec.key} onChange={e => { const s = [...specs]; s[i].key = e.target.value; setSpecs(s); }} placeholder="e.g. Thickness" className="flex-1" />
                  <Input value={spec.value} onChange={e => { const s = [...specs]; s[i].value = e.target.value; setSpecs(s); }} placeholder="e.g. 19mm" className="flex-1" />
                  <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8" onClick={() => setSpecs(specs.filter((_, j) => j !== i))}>
                    <X className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Features */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {features.map((f, i) => (
                  <Badge key={i} variant="secondary" className="gap-1 pl-2.5 pr-1.5 py-1">
                    {f}
                    <button onClick={() => setFeatures(features.filter((_, j) => j !== i))}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newFeature}
                  onChange={e => setNewFeature(e.target.value)}
                  placeholder="Add a feature..."
                  onKeyDown={e => {
                    if (e.key === "Enter" && newFeature.trim()) {
                      setFeatures([...features, newFeature.trim()]);
                      setNewFeature("");
                    }
                  }}
                />
                <Button variant="outline" onClick={() => { if (newFeature.trim()) { setFeatures([...features, newFeature.trim()]); setNewFeature(""); } }}>
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Product Images */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Product Images</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 mb-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="relative h-20 sm:h-24 rounded-lg bg-muted overflow-hidden group">
                    <img
                      src={`https://images.unsplash.com/photo-155861866${i}-fcd25c85f82e?w=200`}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <button className="absolute top-1.5 right-1.5 w-5 h-5 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3 h-3 text-white" />
                    </button>
                    {i === 1 && (
                      <span className="absolute bottom-1.5 left-1.5 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full font-medium">Main</span>
                    )}
                  </div>
                ))}
                <button className="h-20 sm:h-24 rounded-lg border-2 border-dashed border-muted-foreground/20 flex flex-col items-center justify-center gap-1 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                  <Upload className="w-4 h-4 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground">Upload</span>
                </button>
              </div>
              <p className="text-xs text-muted-foreground">Upload 4-6 images. Supported: JPG, PNG, WebP. Max 5MB each.</p>
            </CardContent>
          </Card>

          {/* SEO */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">SEO Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <Label>Meta Title <span className="text-muted-foreground text-xs">(60 chars max)</span></Label>
                <Input placeholder="Premium Plywood 710 - Best for Furniture" maxLength={60} />
              </div>
              <div className="space-y-2">
                <Label>Meta Description <span className="text-muted-foreground text-xs">(160 chars max)</span></Label>
                <Textarea placeholder="High-quality marine plywood sheets..." maxLength={160} className="min-h-[72px]" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pb-2">
          <Button
            className="h-10 w-full sm:w-auto sm:min-w-[180px] bg-primary hover:bg-primary/90"
            onClick={handleSave}
          >
            <Save className="w-4 h-4 mr-2" /> Save Product
          </Button>
        </div>
      </div>
    </div>
  );
}

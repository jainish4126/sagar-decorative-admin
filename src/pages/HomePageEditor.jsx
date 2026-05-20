import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Upload, Save, Plus, X, GripVertical,
  ArrowUp, ArrowDown, Star, Pencil, Trash2
} from "lucide-react";
import {
  heroContent, welcomeSection, productSection, products,
  testimonialSection, testimonials,
  whyChooseSection, applicationAreas, companySettings
} from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { useToast } from "@/components/ui/use-toast";

function SectionCard({ title, children }) {
  return (
    <Card className="border-0 shadow-sm w-full">
      <CardHeader className="rounded-t-xl">
        <CardTitle className="text-base font-display">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">{children}</CardContent>
    </Card>
  );
}

export default function HomePageEditor() {
  const { toast } = useToast();
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [formRating, setFormRating] = useState(5.0);
  const [formFeatured, setFormFeatured] = useState(false);
  const [formStatus, setFormStatus] = useState("published");
  const [whyChooseTitle, setWhyChooseTitle] = useState(whyChooseSection.title);
  const [whyChooseDescription, setWhyChooseDescription] = useState(whyChooseSection.description);
  const [whyChooseItems, setWhyChooseItems] = useState(whyChooseSection.items);

  const handleSave = (section) => {
    toast({ title: "Changes Saved", description: `${section} section has been updated.` });
  };

  const updateWhyChooseItem = (index, field, value) => {
    setWhyChooseItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const handleWhyChooseImageUpload = (index, file) => {
    if (!file) return;
    const imagePreview = URL.createObjectURL(file);
    setWhyChooseItems((prev) =>
      prev.map((item, i) => (
        i === index
          ? { ...item, image: imagePreview, imageName: file.name }
          : item
      ))
    );
  };

  const moveWhyChooseItem = (index, direction) => {
    setWhyChooseItems((prev) => {
      const next = [...prev];
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removeWhyChooseItem = (index) => {
    setWhyChooseItems((prev) => prev.filter((_, i) => i !== index));
  };

  const addWhyChooseItem = () => {
    setWhyChooseItems((prev) => [...prev, { image: "", keyword: "", imageName: "" }]);
  };

  const handleWhyChooseSave = () => {
    if (!whyChooseTitle.trim()) {
      toast({ title: "Missing Title", description: "Please add a title.", variant: "destructive" });
      return;
    }

    if (!whyChooseDescription.trim()) {
      toast({ title: "Missing Description", description: "Please add a description.", variant: "destructive" });
      return;
    }

    if (whyChooseItems.length === 0) {
      toast({ title: "Add Items", description: "Please add at least one image + keyword item.", variant: "destructive" });
      return;
    }

    const hasInvalidItem = whyChooseItems.some(
      (item) => !String(item.image || "").trim() || !String(item.keyword || "").trim()
    );

    if (hasInvalidItem) {
      toast({
        title: "Incomplete Item",
        description: "Each row must include both image and keyword.",
        variant: "destructive",
      });
      return;
    }
    toast({ title: "Changes Saved", description: "Why Choose section UI updated." });
  };

  return (
    <div>
      <PageHeader
        title="Home Page Editor"
        description="Edit all sections of your homepage."
      />

      <div className="space-y-4 w-full">
        <Tabs defaultValue="hero" className="w-full space-y-4">
          <div className="w-full overflow-x-auto">
            <TabsList className="inline-flex h-auto min-w-full justify-start rounded-xl border bg-card p-1">
              <TabsTrigger value="hero" className="whitespace-nowrap">Hero Section</TabsTrigger>
              <TabsTrigger value="welcome" className="whitespace-nowrap">Welcome Section</TabsTrigger>
              <TabsTrigger value="product" className="whitespace-nowrap">Product Section</TabsTrigger>
              <TabsTrigger value="testimonials" className="whitespace-nowrap">Testimonials Section</TabsTrigger>
              <TabsTrigger value="why-choose" className="whitespace-nowrap">Why Choose</TabsTrigger>
              <TabsTrigger value="application-areas" className="whitespace-nowrap">Application Areas (4 Cards)</TabsTrigger>
              <TabsTrigger value="footer" className="whitespace-nowrap">Footer</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="hero" className="mt-0">
        {/* Hero Section */}
        <SectionCard title="Hero Section">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Headline</Label>
              <Input defaultValue={heroContent.headline} />
            </div>
            <div className="space-y-2">
              <Label>Subheadline</Label>
              <Textarea defaultValue={heroContent.subheadline} className="min-h-[80px]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Button Text</Label>
                <Input defaultValue={heroContent.buttonText} />
              </div>
              <div className="space-y-2">
                <Label>Button Link</Label>
                <Input defaultValue={heroContent.buttonLink} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Hero Image</Label>
              <div className="flex items-start gap-4">
                <img src={heroContent.heroImage} alt="Hero" className="w-40 h-24 rounded-xl object-cover" />
                <button className="flex-1 h-24 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-1 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Change Image</span>
                </button>
              </div>
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Hero")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="welcome" className="mt-0">
        {/* Welcome Section */}
        <SectionCard title="Welcome Section">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input defaultValue={welcomeSection.title} />
            </div>
            <div className="space-y-2">
              <Label>Subtitle</Label>
              <Input defaultValue={welcomeSection.subtitle} />
            </div>
            <div className="space-y-2">
              <Label>Paragraph Text</Label>
              <Textarea defaultValue={welcomeSection.paragraph} className="min-h-[120px]" />
            </div>
            <div className="space-y-2">
              <Label>Images (Multiple)</Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {welcomeSection.images.map((img, idx) => (
                  <div key={idx} className="relative group">
                    <img src={img} alt={`Welcome ${idx}`} className="w-full h-24 rounded-xl object-cover" />
                    <button className="absolute top-1 right-1 bg-background/80 hover:bg-destructive hover:text-destructive-foreground p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button className="h-24 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-1 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Add Image</span>
                </button>
              </div>
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Welcome")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="product" className="mt-0">
        {/* Product Section */}
        <SectionCard title="Product Section">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input defaultValue={productSection.title} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea defaultValue={productSection.description} className="min-h-[80px]" />
            </div>
            <div className="space-y-2">
              <Label>Select Products</Label>
              <div className="flex flex-wrap gap-2 mb-3">
                {productSection.selectedProducts.map((prod, idx) => (
                  <Badge key={idx} variant="secondary" className="gap-1 pl-3 pr-1.5 py-1.5">
                    {prod}
                    <button className="hover:text-destructive transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <Select>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Add a product..." />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button variant="outline"><Plus className="w-4 h-4" /></Button>
              </div>
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Product Section")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="testimonials" className="mt-0">
        {/* Testimonials */}
        <SectionCard title="Testimonials Section">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input defaultValue={testimonialSection.title} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea defaultValue={testimonialSection.description} className="min-h-[80px]" />
            </div>

            <div className="space-y-3">
              <Label>Statistics Highlights</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {testimonialSection.stats.map((stat, idx) => (
                  <div key={idx} className="p-3 bg-muted/30 border rounded-xl space-y-2">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Stat Value</Label>
                      <Input defaultValue={stat.value} className="h-8" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">Stat Label</Label>
                      <Input defaultValue={stat.label} className="h-8" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <Label>All Testimonials</Label>
                {!showTestimonialForm && (
                  <Button size="sm" variant="outline" onClick={() => {
                    setEditingTestimonial(null);
                    setFormRating(5.0);
                    setFormFeatured(false);
                    setFormStatus("published");
                    setShowTestimonialForm(true);
                  }}>
                    <Plus className="w-4 h-4 mr-1" /> Add New
                  </Button>
                )}
              </div>
              
              {showTestimonialForm ? (
                <div className="p-5 bg-muted/20 border rounded-xl space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{editingTestimonial ? "Edit Testimonial" : "Add New Testimonial"}</h4>
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShowTestimonialForm(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Customer Name</Label>
                        <Input defaultValue={editingTestimonial?.name || ""} placeholder="e.g. Sarah Mitchell" />
                      </div>
                      <div className="space-y-2">
                        <Label>Company / Title</Label>
                        <Input defaultValue={editingTestimonial?.title || ""} placeholder="e.g. Lead Interior Designer" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Rating (0 - 5)</Label>
                      <div className="flex items-center gap-4">
                        <Input 
                          type="number" 
                          min="0" max="5" step="0.1" 
                          value={formRating}
                          onChange={(e) => setFormRating(parseFloat(e.target.value) || 0)}
                          className="w-24"
                        />
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(i => (
                            <Star
                              key={i}
                              className={`w-5 h-5 ${
                                i <= Math.round(formRating) 
                                  ? "text-amber-400 fill-amber-400" 
                                  : "text-muted-foreground/20"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium">{formRating.toFixed(1)} / 5.0</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Testimonial Text</Label>
                      <Textarea defaultValue={editingTestimonial?.text || ""} placeholder="What did the customer say..." className="min-h-[100px]" />
                    </div>

                    <div className="space-y-2">
                      <Label>Customer Avatar</Label>
                      <div className="flex items-center gap-4">
                        {editingTestimonial?.avatar ? (
                          <img src={editingTestimonial.avatar} alt="Avatar" className="w-12 h-12 rounded-full object-cover" />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                            <Upload className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                        <Button variant="outline" size="sm">Upload Photo</Button>
                      </div>
                    </div>


                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {testimonials.map(t => (
                  <div key={t.id} className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-sm truncate">{t.name}</h3>
                          <p className="text-xs text-muted-foreground truncate">{t.title}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => {
                            setEditingTestimonial(t);
                            setFormRating(t.rating);
                            setFormFeatured(t.featured);
                            setFormStatus(t.status);
                            setShowTestimonialForm(true);
                          }}>
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex gap-0.5 mt-1 mb-2">
                        {[1, 2, 3, 4, 5].map(i => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i <= t.rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground/20"}`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">"{t.text}"</p>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Testimonials")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="why-choose" className="mt-0">
        {/* Why Choose Section */}
        <SectionCard title="Why Choose">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={whyChooseTitle}
                onChange={(e) => setWhyChooseTitle(e.target.value)}
                placeholder="e.g. Why Choose Sagar Decorative"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={whyChooseDescription}
                onChange={(e) => setWhyChooseDescription(e.target.value)}
                className="min-h-[90px]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Image + Keyword Items</Label>
                <span className="text-xs text-muted-foreground">Dynamic rows</span>
              </div>
              <div className="space-y-3">
                {whyChooseItems.map((item, i) => (
                  <div key={`why-choose-item-${i}`} className="p-3 bg-muted/30 border rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Item {i + 1}</span>
                      <div className="flex items-center gap-1">
                        <GripVertical className="w-4 h-4 text-muted-foreground" />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={i === 0}
                          onClick={() => moveWhyChooseItem(i, "up")}
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          disabled={i === whyChooseItems.length - 1}
                          onClick={() => moveWhyChooseItem(i, "down")}
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => removeWhyChooseItem(i)}
                        >
                          <X className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-3 items-start">
                      <div className="w-[120px] h-[80px] rounded-lg border bg-background overflow-hidden">
                        {item.image ? (
                          <img src={item.image} alt={`Why Choose ${i + 1}`} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No image</div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <input
                          id={`why-choose-image-${i}`}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleWhyChooseImageUpload(i, e.target.files?.[0])}
                        />
                        <label
                          htmlFor={`why-choose-image-${i}`}
                          className="h-10 border rounded-md flex items-center justify-center gap-2 text-sm cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-colors"
                        >
                          <Upload className="w-4 h-4 text-muted-foreground" />
                          <span>{item.imageName || "Upload Image"}</span>
                        </label>
                      </div>
                    </div>

                    <Input
                      value={item.keyword || ""}
                      onChange={(e) => updateWhyChooseItem(i, "keyword", e.target.value)}
                      placeholder={`Keyword ${i + 1}`}
                    />
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addWhyChooseItem}>
                <Plus className="w-4 h-4 mr-1" /> Add Item
              </Button>
            </div>

            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={handleWhyChooseSave}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="application-areas" className="mt-0">
        {/* Application Areas */}
        <SectionCard title="Application Areas (4 Cards)">
          <div className="space-y-3">
            {applicationAreas.map((area, i) => (
              <div key={area.id} className="p-4 bg-muted/30 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Card {i + 1}</span>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7" disabled={i === 0}><ArrowUp className="w-3.5 h-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7" disabled={i === applicationAreas.length - 1}><ArrowDown className="w-3.5 h-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive"><X className="w-3.5 h-3.5" /></Button>
                  </div>
                </div>
                <Input defaultValue={area.title} placeholder="Title" />
                <Textarea defaultValue={area.description} placeholder="Description" className="min-h-[60px]" />
              </div>
            ))}
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Application Areas")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>

          <TabsContent value="footer" className="mt-0">
        {/* Footer */}
        <SectionCard title="Footer">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Company Description</Label>
              <Textarea defaultValue="Welcome to Sagar Decorative - your trusted supplier of premium veneers, plywood, laminates, and MDF boards." className="min-h-[80px]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>GST Number</Label>
                <Input defaultValue={companySettings.gstNumber} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue={companySettings.email} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input defaultValue={companySettings.address} />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue={companySettings.phone1} />
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => handleSave("Footer")}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
          </div>
        </SectionCard>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

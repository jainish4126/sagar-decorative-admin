import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Save, Plus, X, ArrowUp, ArrowDown } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { useToast } from "@/components/ui/use-toast";

// ─── Reusable Section Wrapper (same as HomePageEditor) ───────────────────────
function SectionCard({ title, children }) {
  return (
    <Card className="mb-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-display">{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

// ─── Image Upload Field ───────────────────────────────────────────────────────
function ImageUploadField({ label, preview, onChange }) {
  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 text-center hover:border-gray-300 transition-colors">
        {preview ? (
          <div className="relative inline-block">
            <img
              src={preview}
              alt="preview"
              className="max-h-40 rounded-md mx-auto object-cover"
            />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <label className="cursor-pointer flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600">
            <Upload className="w-8 h-8" />
            <span className="text-sm">Click to upload image</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onChange(URL.createObjectURL(file));
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
}

// ─── Default State ────────────────────────────────────────────────────────────
const defaultBanner = {
  title: "About Us",
  description: "We are a company committed to excellence, innovation, and quality.",
  image: "",
};

const defaultMission = {
  missionDescription: "Our mission is to deliver world-class products that empower our customers.",
  visionDescription: "Our vision is to be the most trusted and innovative brand in our industry.",
};

const defaultStory = {
  storyDescription:
    "Founded over a decade ago, our journey began with a simple idea — to make quality accessible to everyone.",
  quote: "Quality is not an act, it is a habit.",
  image: "",
};

const defaultCommitment = {
  title: "Our Commitment",
  description: "We are committed to upholding the highest standards in everything we do.",
  items: [
    { id: 1, heading: "Quality Assurance", description: "Every product undergoes rigorous quality checks." },
    { id: 2, heading: "Customer First", description: "We put our customers at the center of every decision." },
  ],
};

const defaultSustainability = {
  title: "Our Sustainability Pledge",
  description: "We believe in building a better tomorrow through responsible practices.",
  subtitles: ["Eco-Friendly Manufacturing", "Zero Waste Initiative", "Renewable Energy Usage"],
  image: "",
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AboutPageEditor() {
  const { toast } = useToast();

  const [banner, setBanner] = useState(defaultBanner);
  const [mission, setMission] = useState(defaultMission);
  const [story, setStory] = useState(defaultStory);
  const [commitment, setCommitment] = useState(defaultCommitment);
  const [sustainability, setSustainability] = useState(defaultSustainability);

  // ── Commitment helpers ───────────────────────────────────────────────────────
  const addCommitmentItem = () =>
    setCommitment((p) => ({
      ...p,
      items: [...p.items, { id: Date.now(), heading: "", description: "" }],
    }));

  const removeCommitmentItem = (id) =>
    setCommitment((p) => ({ ...p, items: p.items.filter((i) => i.id !== id) }));

  const updateCommitmentItem = (id, field, value) =>
    setCommitment((p) => ({
      ...p,
      items: p.items.map((i) => (i.id === id ? { ...i, [field]: value } : i)),
    }));

  const moveCommitmentItem = (index, direction) => {
    const items = [...commitment.items];
    const swap = direction === "up" ? index - 1 : index + 1;
    if (swap < 0 || swap >= items.length) return;
    [items[index], items[swap]] = [items[swap], items[index]];
    setCommitment((p) => ({ ...p, items }));
  };

  // ── Sustainability helpers ────────────────────────────────────────────────────
  const addSubtitle = () =>
    setSustainability((p) => ({ ...p, subtitles: [...p.subtitles, ""] }));

  const removeSubtitle = (index) =>
    setSustainability((p) => ({
      ...p,
      subtitles: p.subtitles.filter((_, i) => i !== index),
    }));

  const updateSubtitle = (index, value) =>
    setSustainability((p) => {
      const subtitles = [...p.subtitles];
      subtitles[index] = value;
      return { ...p, subtitles };
    });

  // ── Save ─────────────────────────────────────────────────────────────────────
  const handleSave = (section) => {
    // Replace with your real API call
    console.log("Saving:", section, { banner, mission, story, commitment, sustainability });
    toast({ title: "Saved successfully", description: `${section} section has been updated.` });
  };

  return (
    <div className="">
      <PageHeader
        title="About Page Editor"
        description="Manage all content sections of the About page"
      />
    
      <Tabs defaultValue="banner" className="w-full space-y-4">
        <div className="w-full overflow-x-auto">
        <TabsList className="inline-flex h-auto min-w-full justify-start rounded-xl border bg-card p-1">
          <TabsTrigger value="banner">Banner</TabsTrigger>
          <TabsTrigger value="mission">Mission & Vision</TabsTrigger>
          <TabsTrigger value="story">Our Story</TabsTrigger>
          <TabsTrigger value="commitment">Commitment</TabsTrigger>
          <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
        </TabsList>
        </div>

        {/* ── BANNER ─────────────────────────────────────────────────────── */}
        <TabsContent value="banner">
          <SectionCard title="Banner Section">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={banner.title}
                  onChange={(e) => setBanner({ ...banner, title: e.target.value })}
                  placeholder="e.g. About Us"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  rows={3}
                  value={banner.description}
                  onChange={(e) => setBanner({ ...banner, description: e.target.value })}
                  placeholder="Short banner description..."
                />
              </div>
              <ImageUploadField
                label="Banner Image"
                preview={banner.image}
                onChange={(url) => setBanner({ ...banner, image: url })}
              />
              <div className="flex justify-end">
                <Button onClick={() => handleSave("Banner")} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Banner
                </Button>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        {/* ── MISSION & VISION ───────────────────────────────────────────── */}
        <TabsContent value="mission">
          <SectionCard title="Mission & Vision Section">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Mission Description</Label>
                <Textarea
                  rows={4}
                  value={mission.missionDescription}
                  onChange={(e) => setMission({ ...mission, missionDescription: e.target.value })}
                  placeholder="Describe your company's mission..."
                />
              </div>
              <div className="space-y-2">
                <Label>Vision Description</Label>
                <Textarea
                  rows={4}
                  value={mission.visionDescription}
                  onChange={(e) => setMission({ ...mission, visionDescription: e.target.value })}
                  placeholder="Describe your company's vision..."
                />
              </div>
              <div className="flex justify-end">
                <Button onClick={() => handleSave("Mission & Vision")} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Mission & Vision
                </Button>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        {/* ── OUR STORY ──────────────────────────────────────────────────── */}
        <TabsContent value="story">
          <SectionCard title="Our Story Section">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Story Description</Label>
                <Textarea
                  rows={5}
                  value={story.storyDescription}
                  onChange={(e) => setStory({ ...story, storyDescription: e.target.value })}
                  placeholder="Tell your company's story..."
                />
              </div>
              <div className="space-y-2">
                <Label>Quote</Label>
                <Input
                  value={story.quote}
                  onChange={(e) => setStory({ ...story, quote: e.target.value })}
                  placeholder="A meaningful quote..."
                />
              </div>
              <ImageUploadField
                label="Story Image"
                preview={story.image}
                onChange={(url) => setStory({ ...story, image: url })}
              />
              <div className="flex justify-end">
                <Button onClick={() => handleSave("Our Story")} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Our Story
                </Button>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        {/* ── COMMITMENT ─────────────────────────────────────────────────── */}
        <TabsContent value="commitment">
          <SectionCard title="Commitment Section">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Section Title</Label>
                <Input
                  value={commitment.title}
                  onChange={(e) => setCommitment({ ...commitment, title: e.target.value })}
                  placeholder="e.g. Our Commitment"
                />
              </div>
              <div className="space-y-2">
                <Label>Section Description</Label>
                <Textarea
                  rows={3}
                  value={commitment.description}
                  onChange={(e) => setCommitment({ ...commitment, description: e.target.value })}
                  placeholder="Brief description..."
                />
              </div>

              {/* Dynamic Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700">
                    Commitment Items ({commitment.items.length})
                  </Label>
                  <Button variant="outline" size="sm" onClick={addCommitmentItem} className="flex items-center gap-1 text-xs">
                    <Plus className="w-3 h-3" /> Add Item
                  </Button>
                </div>

                {commitment.items.length === 0 && (
                  <div className="text-center py-6 text-gray-400 text-sm border border-dashed border-gray-200 rounded-lg">
                    No items yet. Click "Add Item" to get started.
                  </div>
                )}

                {commitment.items.map((item, index) => (
                  <Card key={item.id} className="bg-gray-50 border border-gray-200">
                    <CardContent className="pt-4 pb-3 px-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Item {index + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-7 w-7"
                            onClick={() => moveCommitmentItem(index, "up")} disabled={index === 0}>
                            <ArrowUp className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7"
                            onClick={() => moveCommitmentItem(index, "down")}
                            disabled={index === commitment.items.length - 1}>
                            <ArrowDown className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="icon"
                            className="h-7 w-7 text-red-500 hover:text-red-700 hover:bg-red-50"
                            onClick={() => removeCommitmentItem(item.id)}>
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Heading</Label>
                        <Input
                          value={item.heading}
                          onChange={(e) => updateCommitmentItem(item.id, "heading", e.target.value)}
                          placeholder="e.g. Quality Assurance"
                          className="h-8 text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Description</Label>
                        <Textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) => updateCommitmentItem(item.id, "description", e.target.value)}
                          placeholder="Describe this commitment point..."
                          className="text-sm resize-none"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSave("Commitment")} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Commitment
                </Button>
              </div>
            </div>
          </SectionCard>
        </TabsContent>

        {/* ── SUSTAINABILITY ─────────────────────────────────────────────── */}
        <TabsContent value="sustainability">
          <SectionCard title="Sustainability Section">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Section Title</Label>
                <Input
                  value={sustainability.title}
                  onChange={(e) => setSustainability({ ...sustainability, title: e.target.value })}
                  placeholder="e.g. Our Sustainability Pledge"
                />
              </div>
              <div className="space-y-2">
                <Label>Section Description</Label>
                <Textarea
                  rows={3}
                  value={sustainability.description}
                  onChange={(e) => setSustainability({ ...sustainability, description: e.target.value })}
                  placeholder="Brief description..."
                />
              </div>

              {/* Dynamic Subtitles */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700">
                    Subtitles ({sustainability.subtitles.length})
                  </Label>
                  <Button variant="outline" size="sm" onClick={addSubtitle} className="flex items-center gap-1 text-xs">
                    <Plus className="w-3 h-3" /> Add Subtitle
                  </Button>
                </div>

                {sustainability.subtitles.length === 0 && (
                  <div className="text-center py-6 text-gray-400 text-sm border border-dashed border-gray-200 rounded-lg">
                    No subtitles yet. Click "Add Subtitle" to get started.
                  </div>
                )}

                {sustainability.subtitles.map((subtitle, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-5 text-right shrink-0">{index + 1}.</span>
                    <Input
                      value={subtitle}
                      onChange={(e) => updateSubtitle(index, e.target.value)}
                      placeholder={`Subtitle ${index + 1}`}
                      className="h-8 text-sm"
                    />
                    <Button
                      variant="ghost" size="icon"
                      className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50 shrink-0"
                      onClick={() => removeSubtitle(index)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </div>

              <ImageUploadField
                label="Sustainability Image"
                preview={sustainability.image}
                onChange={(url) => setSustainability({ ...sustainability, image: url })}
              />

              <div className="flex justify-end">
                <Button onClick={() => handleSave("Sustainability")} className="flex items-center gap-2">
                  <Save className="w-4 h-4" /> Save Sustainability
                </Button>
              </div>
            </div>
          </SectionCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
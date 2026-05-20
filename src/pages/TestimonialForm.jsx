import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Star, Upload, Save } from "lucide-react";
import PageHeader from "@/components/admin/PageHeader";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

export default function TestimonialForm() {
  const { toast } = useToast();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState("published");

  return (
    <div>
      <PageHeader
        title="Add Testimonial"
        description="Add a new customer testimonial or review."
        actions={
          <Link to="/testimonials">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          </Link>
        }
      />

      <div className="max-w-2xl">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label>Customer Name</Label>
              <Input placeholder="e.g. Sarah Mitchell" />
            </div>
            <div className="space-y-2">
              <Label>Company / Title</Label>
              <Input placeholder="e.g. Lead Interior Designer, Mitchell & Associates" />
            </div>

            <div className="space-y-2">
              <Label>Rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <button
                    key={i}
                    onMouseEnter={() => setHoverRating(i)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(i)}
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        i <= (hoverRating || rating)
                          ? "text-amber-400 fill-amber-400"
                          : "text-muted-foreground/20"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Testimonial Text</Label>
              <Textarea placeholder="What did the customer say about your products/service..." className="min-h-[120px]" />
            </div>

            <div className="space-y-2">
              <Label>Customer Avatar</Label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                <Button variant="outline" size="sm">Upload Photo</Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
              <div>
                <p className="text-sm font-medium">Featured on Homepage</p>
                <p className="text-xs text-muted-foreground">Show this testimonial on the home page carousel</p>
              </div>
              <Switch checked={featured} onCheckedChange={setFeatured} />
            </div>

            <div className="space-y-3">
              <Label>Status</Label>
              <RadioGroup value={status} onValueChange={setStatus} className="flex gap-4">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="published" id="t-pub" />
                  <Label htmlFor="t-pub" className="cursor-pointer">Published</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="draft" id="t-draft" />
                  <Label htmlFor="t-draft" className="cursor-pointer">Draft</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex gap-3 pt-4 border-t">
              <Button
                className="bg-primary hover:bg-primary/90"
                onClick={() => toast({ title: "Testimonial Saved", description: "Successfully saved the testimonial." })}
              >
                <Save className="w-4 h-4 mr-2" /> Save Testimonial
              </Button>
              <Link to="/testimonials">
                <Button variant="outline">Cancel</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Globe, Palette, Upload, Save } from "lucide-react";
import { companySettings } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { useToast } from "@/components/ui/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const s = companySettings;

  const handleSave = () => {
    toast({ title: "Settings Saved", description: "Your changes have been saved successfully." });
  };

  return (
    <div>
      <PageHeader title="Contact" description="Manage your company information and website settings." />

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="bg-card border">
          <TabsTrigger value="company" className="gap-2"><Building2 className="w-4 h-4" /> Company</TabsTrigger>
          <TabsTrigger value="social" className="gap-2"><Globe className="w-4 h-4" /> Social Media</TabsTrigger>
          {/* <TabsTrigger value="branding" className="gap-2"><Palette className="w-4 h-4" /> Branding</TabsTrigger> */}
        </TabsList>

        {/* Company Info */}
        <TabsContent value="company">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Company Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input defaultValue={s.name} />
                </div>
                <div className="space-y-2">
                  <Label>Website Title</Label>
                  <Input defaultValue={s.websiteTitle} />
                </div>
              </div> */}
              <div className="space-y-2">
                <Label>Tagline</Label>
                <Input defaultValue={s.tagline} />
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input defaultValue={s.address} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>City</Label>
                  <Input defaultValue={s.city} />
                </div>
                <div className="space-y-2">
                  <Label>State</Label>
                  <Input defaultValue={s.state} />
                </div>
                <div className="space-y-2">
                  <Label>Postal Code</Label>
                  <Input defaultValue={s.postalCode} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone 1</Label>
                  <Input defaultValue={s.phone1} />
                </div>
                <div className="space-y-2">
                  <Label>Phone 2</Label>
                  <Input defaultValue={s.phone2} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue={s.email} />
                </div>
                <div className="space-y-2">
                  <Label>GST Number</Label>
                  <Input defaultValue={s.gstNumber} />
                </div>
              </div>

              {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t">
                <div className="space-y-2">
                  <Label>Logo</Label>
                  <button className="w-full h-28 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Upload Logo</span>
                  </button>
                </div>
                <div className="space-y-2">
                  <Label>Favicon</Label>
                  <button className="w-full h-28 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-colors">
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Upload Favicon</span>
                  </button>
                </div>
              </div> */}

              <Button className="bg-primary hover:bg-primary/90" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Media */}
        <TabsContent value="social">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Social Media Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { label: "Facebook", value: s.social.facebook.url, show: s.social.facebook.show },
                { label: "Instagram", value: s.social.instagram.url, show: s.social.instagram.show },
                { label: "WhatsApp", value: s.social.whatsapp.number, show: s.social.whatsapp.show },
                { label: "YouTube", value: s.social.youtube.url, show: s.social.youtube.show },
                // { label: "LinkedIn", value: s.social.linkedin.url, show: s.social.linkedin.show },
              ].map(social => (
                <div key={social.label} className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="flex-1 space-y-2">
                    <Label>{social.label}</Label>
                    <Input defaultValue={social.value} placeholder={`Enter ${social.label} URL...`} />
                  </div>
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <span className="text-[10px] text-muted-foreground">Show</span>
                    <Switch defaultChecked={social.show} />
                  </div>
                </div>
              ))}
              <Button className="bg-primary hover:bg-primary/90" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branding */}
        {/* <TabsContent value="branding">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Brand Colors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label>Primary Color (Gold)</Label>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl" style={{ backgroundColor: s.branding.primaryColor }} />
                    <Input defaultValue={s.branding.primaryColor} className="flex-1" />
                  </div>
                  <p className="text-xs text-muted-foreground">Used for buttons, links, and accents</p>
                </div>
                <div className="space-y-3">
                  <Label>Secondary Color (Dark)</Label>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl" style={{ backgroundColor: s.branding.secondaryColor }} />
                    <Input defaultValue={s.branding.secondaryColor} className="flex-1" />
                  </div>
                  <p className="text-xs text-muted-foreground">Used for headings and navigation</p>
                </div>
              </div>

              <div className="p-5 bg-muted/30 rounded-xl">
                <p className="text-sm font-medium mb-3">Preview</p>
                <div className="flex gap-3 flex-wrap">
                  <button className="px-5 py-2.5 rounded-lg text-sm font-medium text-white" style={{ backgroundColor: s.branding.primaryColor }}>
                    Primary Button
                  </button>
                  <button className="px-5 py-2.5 rounded-lg text-sm font-medium text-white" style={{ backgroundColor: s.branding.secondaryColor }}>
                    Secondary Button
                  </button>
                  <span className="px-5 py-2.5 text-sm font-medium" style={{ color: s.branding.primaryColor }}>
                    Link Text
                  </span>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90" onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" /> Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent> */}
      </Tabs>
    </div>
  );
}
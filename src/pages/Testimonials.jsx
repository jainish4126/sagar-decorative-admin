import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Star as StarIcon } from "lucide-react";
import { testimonials } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { Link } from "react-router-dom";

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <StarIcon
          key={i}
          className={`w-4 h-4 ${i <= rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground/20"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [filter, setFilter] = useState("all");

  const filtered = testimonials.filter(t => {
    if (filter === "featured") return t.featured;
    if (filter === "published") return t.status === "published";
    if (filter === "draft") return t.status === "draft";
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description={`${testimonials.length} customer testimonials`}
        actions={
          <Link to="/testimonials/new">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Add Testimonial
            </Button>
          </Link>
        }
      />

      <div className="flex gap-3 mb-6">
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px] bg-card">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Testimonials</SelectItem>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="draft">Drafts</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(t => (
          <Card key={t.id} className="border-0 shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-sm">{t.name}</h3>
                      <p className="text-xs text-muted-foreground">{t.title}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Pencil className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                  <StarRating rating={t.rating} />
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-3">"{t.text}"</p>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge variant="outline" className={t.status === "published" ? "bg-emerald-500/10 text-emerald-600 border-emerald-200" : "bg-muted text-muted-foreground"}>
                      {t.status}
                    </Badge>
                    {t.featured && (
                      <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-200">
                        <StarIcon className="w-3 h-3 mr-1 fill-amber-400" /> Featured
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Search, MoreVertical, Pencil, Trash2, Eye, Package } from "lucide-react";
import { products, categories } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { Link } from "react-router-dom";

const badgeColors = {
  Popular: "bg-blue-500/10 text-blue-600 border-blue-200",
  "Best Seller": "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  New: "bg-violet-500/10 text-violet-600 border-violet-200",
  Premium: "bg-amber-500/10 text-amber-600 border-amber-200",
};

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "all" || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div>
      <PageHeader
        title="Products"
        description={`${products.length} products across ${categories.length} categories`}
        actions={
          <Link to="/products/new">
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" /> Add Product
            </Button>
          </Link>
        }
      />

      {/* Category Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(category === cat.name ? "all" : cat.name)}
            className={`p-3 rounded-xl border text-left transition-all duration-200 ${
              category === cat.name
                ? "bg-primary/10 border-primary/30 shadow-sm"
                : "bg-card border-border hover:border-primary/20"
            }`}
          >
            <p className="text-sm font-semibold truncate">{cat.name}</p>
            <p className="text-xs text-muted-foreground mt-1">{cat.productCount} products</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full sm:w-[200px] bg-card">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(c => (
              <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Products List */}
      <div className="space-y-3">
        {filtered.map(product => (
          <Card key={product.id} className="border-0 shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-sm md:text-base">{product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{product.brand} · {product.category}</p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem><Pencil className="w-4 h-4 mr-2" /> Edit</DropdownMenuItem>
                        <DropdownMenuItem><Eye className="w-4 h-4 mr-2" /> Preview</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-sm font-semibold text-primary">{product.price}</span>
                    <Badge variant="outline" className={product.status === "published" ? "bg-emerald-500/10 text-emerald-600 border-emerald-200" : "bg-muted text-muted-foreground"}>
                      {product.status}
                    </Badge>
                    {product.badge && (
                      <Badge variant="outline" className={badgeColors[product.badge]}>
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No products found</p>
        </div>
      )}
    </div>
  );
}

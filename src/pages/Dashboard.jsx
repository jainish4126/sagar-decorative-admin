import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Package,
  Star,
  MessageSquare,
  Image,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
  ExternalLink,
  Globe,
  AlertCircle,
} from "lucide-react";
import { stats } from "@/lib/mockData";
import PageHeader from "@/components/admin/PageHeader";
import { Link } from "react-router-dom";

const LIVE_SITE_URL = "https://your-website.com";

const statCards = [
  {
    label: "Total Products",
    value: stats.totalProducts,
    icon: Package,
    color: "bg-primary/10 text-primary",
    trend: "+12 this month",
    path: "/products",
  },
  {
    label: "Testimonials",
    value: stats.totalTestimonials,
    icon: Star,
    color: "bg-amber-500/10 text-amber-600",
    trend: "+3 this month",
    path: "/pages/home",
  },
  {
    label: "Unread Messages",
    value: stats.unreadMessages,
    icon: MessageSquare,
    color: "bg-destructive/10 text-destructive",
    trend: "5 today",
    path: "/message",
    urgent: true,
  },
  {
    label: "Gallery Images",
    value: stats.totalGalleryImages,
    icon: Image,
    color: "bg-emerald-500/10 text-emerald-600",
    trend: "+8 this week",
    path: "/gallery",
  },
  {
    label: "Catalogs",
    value: stats.totalCatalogs,
    icon: BookOpen,
    color: "bg-blue-500/10 text-blue-600",
    trend: "2 active",
    path: "/catalogs",
  },
  {
    label: "Categories",
    value: stats.totalCategories,
    icon: TrendingUp,
    color: "bg-violet-500/10 text-violet-600",
    trend: "All active",
    path: "/categories",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 mx-auto">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's an overview of your website content."
      />

      <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Live Website</p>
            <p className="text-white/70 text-xs mt-0.5 break-all">{LIVE_SITE_URL}</p>
          </div>
        </div>
        <a
          href={LIVE_SITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0"
        >
          <Button
            variant="secondary"
            size="sm"
            className="bg-white text-primary hover:bg-white/90 font-semibold flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Site
          </Button>
        </a>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
          Content Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statCards.map((stat) => (
            <Link key={stat.label} to={stat.path} className="block group">
              <Card className="group-hover:shadow-lg transition-all duration-300 border border-border/50 shadow-sm cursor-pointer h-full">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold mt-2 tracking-tight">{stat.value}</p>
                      <p
                        className={`text-xs mt-2 flex items-center gap-1 font-medium ${
                          stat.urgent ? "text-destructive" : "text-emerald-600"
                        }`}
                      >
                        {stat.urgent ? (
                          <AlertCircle className="w-3 h-3" />
                        ) : (
                          <ArrowUpRight className="w-3 h-3" />
                        )}
                        {stat.trend}
                      </p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.color} shrink-0`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border/40 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground group-hover:text-foreground/80 transition-colors">
                      View details
                    </span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground group-hover:text-foreground/80 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

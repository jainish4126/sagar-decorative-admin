import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, FileText, Package, MessageSquare,
  BookOpen, Boxes, Image, Settings, ChevronDown, ChevronRight, X, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/AuthContext";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  {
    label: "Pages", icon: FileText, children: [
      { label: "Home Page", path: "/pages/home" },
      { label: "About Page", path: "/pages/about" },
    ]
  },
  { label: "Categories", icon: Boxes, path: "/categories" },
  {
    label: "Products", icon: Package, children: [
      { label: "All Products", path: "/products" },
      { label: "Add New Product", path: "/products/new" },
    ]
  },
  { label: "Catalogs", icon: BookOpen, path: "/catalogs" },
  { label: "Gallery", icon: Image, path: "/gallery" },
  { label: "Message", icon: MessageSquare, path: "/message", badge: 12 },
  { label: "Contact", icon: Settings, path: "/contact" },
];

function SidebarItem({ item, collapsed }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isActive = item.path && location.pathname === item.path;
  const hasChildren = item.children?.length > 0;
  const isChildActive = hasChildren && item.children.some(c => location.pathname === c.path);

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
            isChildActive
              ? "bg-sidebar-accent text-sidebar-primary"
              : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
          )}
        >
          <item.icon className="w-[18px] h-[18px] shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {open || isChildActive ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </>
          )}
        </button>
        {!collapsed && (open || isChildActive) && (
          <div className="ml-4 mt-1 space-y-0.5 border-l border-sidebar-border pl-3">
            {item.children.map(child => (
              <Link
                key={child.path}
                to={child.path}
                className={cn(
                  "block px-3 py-2 rounded-lg text-sm transition-all duration-200",
                  location.pathname === child.path
                    ? "bg-sidebar-primary/10 text-sidebar-primary font-medium"
                    : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                )}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
        isActive
          ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg shadow-sidebar-primary/20"
          : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
      )}
    >
      <item.icon className="w-[18px] h-[18px] shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1">{item.label}</span>
          {item.badge && (
            <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-0.5 rounded-full">
              {item.badge}
            </span>
          )}
        </>
      )}
    </Link>
  );
}

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside className={cn(
        "fixed top-0 left-0 h-full z-50 bg-sidebar flex flex-col transition-transform duration-300",
        "w-[260px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="p-5 border-b border-sidebar-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
                <span className="text-sidebar-primary-foreground font-bold text-sm">SD</span>
              </div>
              <div>
                <h1 className="font-display text-sidebar-foreground font-semibold text-[15px] leading-tight">Sagar Decorative</h1>
                <p className="text-[11px] text-sidebar-foreground/50 font-medium">Admin Panel</p>
              </div>
            </div>
            <button className="lg:hidden text-sidebar-foreground/60" onClick={() => setMobileOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuItems.map((item) => (
            <SidebarItem key={item.label} item={item} />
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

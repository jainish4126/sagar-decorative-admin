import React, { useMemo, useState } from "react";
import { Bell, ChevronDown, KeyRound, LogOut, Menu, Search, ShieldCheck, User2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/AuthContext";
import { useToast } from "@/components/ui/use-toast";

const initialPasswordForm = {
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
};

export default function TopBar({ onMenuClick }) {
  const { toast } = useToast();
  const { user, logout, changePassword, isLoadingAuth } = useAuth();
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordForm, setPasswordForm] = useState(initialPasswordForm);

  const profileName = user?.name || "Sagar";
  const loginId = user?.email || "admin@sagardecorative.com";
  const userRole = user?.role || "admin";

  const profileInitials = useMemo(() => {
    return profileName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "SA";
  }, [profileName]);

  const openChangePasswordDialog = () => {
    setPasswordForm(initialPasswordForm);
    setPasswordError("");
    setIsChangePasswordOpen(true);
  };

  const handlePasswordInputChange = (event) => {
    const { name, value } = event.target;
    setPasswordForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setPasswordError("");

    const result = await changePassword(passwordForm);

    if (result?.success) {
      setIsChangePasswordOpen(false);
      setPasswordForm(initialPasswordForm);
      toast({
        title: "Password Updated",
        description: "Your password has been changed successfully.",
      });
      return;
    }

    const errorMessage = result?.error || "Unable to update password. Please try again.";
    setPasswordError(errorMessage);
    toast({
      variant: "destructive",
      title: "Password Update Failed",
      description: errorMessage,
    });
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 h-16">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
              <Menu className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-card" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-md py-1 pl-3 pr-2 border-l border-border transition-colors hover:bg-accent/50">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground text-xs font-semibold">{profileInitials}</span>
                  </div>
                  <span className="text-sm font-medium hidden sm:inline">{profileName}</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground hidden sm:block" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-[320px] p-0">
                <div className="p-4 bg-muted/40 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-semibold">{profileInitials}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{profileName}</p>
                      <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 space-y-2">
                  <DropdownMenuLabel className="px-1 py-1 text-xs uppercase tracking-wider text-muted-foreground">
                    Account Details
                  </DropdownMenuLabel>

                  <div className="rounded-md border border-border bg-card p-3 space-y-2">
                    <div className="flex items-start gap-2">
                      <User2 className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <div className="min-w-0">
                        <p className="text-[11px] text-muted-foreground">Login ID</p>
                        <p className="text-sm font-medium text-foreground truncate">{loginId}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <div>
                        <p className="text-[11px] text-muted-foreground">Access</p>
                        <p className="text-sm font-medium text-foreground capitalize">{userRole}</p>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-2" />

                  <DropdownMenuItem onSelect={openChangePasswordDialog}>
                    <KeyRound className="w-4 h-4" /> Change Password
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={handleLogout} className="text-destructive focus:text-destructive">
                    <LogOut className="w-4 h-4" /> Log out
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </div>
      </header>

      <Dialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="font-display">Change Password</DialogTitle>
            <DialogDescription>
              Update your account password. Use a strong password with at least 6 characters.
            </DialogDescription>
          </DialogHeader>

          <form className="space-y-4" onSubmit={handleChangePassword}>
            <div className="space-y-2">
              <Label htmlFor="oldPassword">Old Password</Label>
              <Input
                id="oldPassword"
                name="oldPassword"
                type="password"
                autoComplete="current-password"
                value={passwordForm.oldPassword}
                onChange={handlePasswordInputChange}
                placeholder="Enter old password"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                value={passwordForm.newPassword}
                onChange={handlePasswordInputChange}
                placeholder="Enter new password"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={passwordForm.confirmPassword}
                onChange={handlePasswordInputChange}
                placeholder="Re-enter new password"
                required
              />
            </div>

            {passwordError && (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {passwordError}
              </p>
            )}

            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setIsChangePasswordOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoadingAuth}>
                {isLoadingAuth ? "Updating..." : "Update Password"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

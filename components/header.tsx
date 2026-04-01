"use client";

import { useDashboard } from "@/context/DashboardContext";
import { ThemeToggle } from "./theme-toggle";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LineChart, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function Header() {
  const { role, setRole } = useDashboard();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [email, setEmail] = useState("admin@findash.com");
  const [password, setPassword] = useState("password123");

  const handleRoleChange = (val: string | null) => {
    if (!val) return;
    if (val === 'Admin') {
      setShowAuthModal(true);
    } else {
      setRole('viewer');
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRole('admin');
    setShowAuthModal(false);
    toast.success("Successfully logged in as Admin!");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto justify-between">
        <div className="flex gap-2 items-center font-bold text-xl tracking-tight text-primary">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm">
            <LineChart className="w-5 h-5" />
          </div>
          <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-primary/60">
            FinDash
          </span>
        </div>
        
        <div className="flex flex-1 items-center justify-end gap-4 md:gap-6">
          <div className="flex items-center gap-2 bg-muted/40 p-1 rounded-lg border border-border/50">
            <div className="hidden sm:flex text-sm text-muted-foreground mr-1 pl-2 font-medium">Role</div>
            <Select value={role === 'admin' ? 'Admin' : 'Viewer'} onValueChange={handleRoleChange}>
              <SelectTrigger className="w-[110px] h-8 bg-background border-none shadow-sm focus:ring-1">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Viewer">Viewer</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <Dialog open={showAuthModal} onOpenChange={setShowAuthModal}>
        <DialogContent className="sm:max-w-[400px]">
          <form onSubmit={handleAuthSubmit}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                Admin Authentication
              </DialogTitle>
              <DialogDescription>
                Please login to access administrator controls.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  readOnly
                  className="bg-muted/50 cursor-not-allowed"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  readOnly
                  className="bg-muted/50 cursor-not-allowed"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setShowAuthModal(false)}>
                Cancel
              </Button>
              <Button type="submit">Login</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </header>
  );
}

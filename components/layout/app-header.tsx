'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Menu, Search, Sparkles, LogOut, User } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { useAppStore } from '@/store/app-store';
import { AiChatModal } from '@/components/ui/ai-chat-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function AppHeader() {
  const { toggleSidebar } = useAppStore();
  const router = useRouter();
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  const handleLogout = () => {
    // Basic redirect for now
    router.push('/');
  };

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-border bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          aria-label="Toggle sidebar"
          onClick={toggleSidebar}
          className="hidden rounded-full border border-border bg-white p-2 text-muted-foreground transition hover:bg-muted lg:inline-flex"
          type="button"
        >
          <Menu className="h-4 w-4" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search surgeries, rooms, staff" className="w-[320px] pl-11" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsAiChatOpen(true)}
          className="hidden items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-muted md:inline-flex" 
          type="button"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Ask SurgiFlow AI
        </button>
        <button className="rounded-full border border-border bg-white p-2 text-muted-foreground hover:bg-muted" type="button">
          <Bell className="h-4 w-4" />
        </button>
        
        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="outline-none">
              <Avatar className="h-10 w-10 border border-border hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarFallback className="bg-secondary text-sm font-semibold text-secondary-foreground">SF</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-xl p-2 z-[150] bg-white/95 backdrop-blur-xl border border-border/60 shadow-xl shadow-primary/5">
            <DropdownMenuLabel className="p-2">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-bold leading-none">Admin User</p>
                <p className="text-xs font-semibold text-muted-foreground">admin@surgiflow.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/60" />
            <DropdownMenuItem 
              onClick={() => router.push('/settings')}
              className="p-2 rounded-lg cursor-pointer hover:bg-primary/5 hover:text-primary transition-colors focus:bg-primary/5 focus:text-primary"
            >
              <User className="mr-2 h-4 w-4" />
              <span className="font-semibold text-sm">Profile Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-border/60" />
            <DropdownMenuItem 
              onClick={handleLogout}
              className="p-2 rounded-lg cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive transition-colors"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span className="font-semibold text-sm">Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AiChatModal 
        isOpen={isAiChatOpen} 
        onClose={() => setIsAiChatOpen(false)} 
      />
    </header>
  );
}

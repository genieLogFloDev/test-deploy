import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LogOut, Settings, User, Shield } from 'lucide-react';
import { useSessionContext } from '@/context/SessionContext';
import { getUserInitials, getFullName } from '@/utils/authUtils';
import LogoutButton from '@/components/ui/LogoutButton';

interface UserProfileProps {
  className?: string;
  showSettings?: boolean;
  compact?: boolean;
}

export default function UserProfile({ 
  className = '', 
  showSettings = false,
  compact = false 
}: UserProfileProps) {
  const { user, isAuthenticated } = useSessionContext();
  const [showDropdown, setShowDropdown] = useState(false);

  if (!isAuthenticated || !user) {
    return null;
  }

  const initials = getUserInitials(user);
  const fullName = getFullName(user);
  const userEmail = user.email || '';
  const isAdmin = user.role === 'admin';

  if (compact) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber to-gold flex items-center justify-center">
          <span className="text-white font-serif text-xs font-bold">{initials}</span>
        </div>
        <LogoutButton variant="ghost" size="icon" className="text-cream/30 hover:text-cream/60" />
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber to-gold flex items-center justify-center">
          <span className="text-white font-serif text-sm font-bold">{initials}</span>
        </div>
        
        {/* User Info */}
        <div className="flex-1 min-w-0">
          <p className="text-cream text-sm font-medium truncate">{fullName}</p>
          <p className="text-cream/40 text-xs truncate font-mono">{userEmail}</p>
          {isAdmin && (
            <Badge className="bg-amber/10 text-amber border border-amber/20 text-[0.6rem] mt-1">
              <Shield className="w-2.5 h-2.5 mr-1" />
              Admin
            </Badge>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-1">
          {showSettings && (
            <Button variant="ghost" size="icon" className="text-cream/30 hover:text-cream/60">
              <Settings className="w-4 h-4" />
            </Button>
          )}
          <LogoutButton variant="ghost" size="icon" className="text-cream/30 hover:text-cream/60" />
        </div>
      </div>
    </div>
  );
}

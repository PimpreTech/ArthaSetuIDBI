'use client';
import { useApp } from '@/context/AppContext';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { FloatingAvatar } from '@/components/AvatarWidget';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isAuthenticated) router.replace('/');
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const isChat = pathname === '/chat';

  return (
    <>
      {children}
      <BottomNav />
      {/* Floating Avatar on all screens except chat */}
      {!isChat && (
        <Link href="/chat" className="floating-avatar-link">
          <FloatingAvatar />
        </Link>
      )}
    </>
  );
}

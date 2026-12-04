'use client';

import React from 'react';
import { usePathname } from 'fumadocs-core/framework';
import { resolveProjectIcon, getProjectFromPathname } from '@/lib/projects';

export function NavTitle(): React.JSX.Element {
  const pathname = usePathname();
  const current = getProjectFromPathname(pathname);

  return (
    <>
      {resolveProjectIcon(current.id, 'size-5')}
      <span>{current.title}</span>
    </>
  );
}

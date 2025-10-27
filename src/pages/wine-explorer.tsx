import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

export const Route = createFileRoute('/wine-explorer')({
  component: WineExplorerRedirect,
});

function WineExplorerRedirect() {
  const navigate = useNavigate({ from: '/wine-explorer' });

  useEffect(() => {
    navigate({ to: '/', hash: 'workspace', replace: true });
  }, [navigate]);

  return null;
}

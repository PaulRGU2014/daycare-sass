"use client";

import { useEffect, useRef } from "react";
import Player from "@vimeo/player";

interface VimeoPlayerClientProps {
  videoId: string;
}

export default function VimeoPlayerClient({ videoId }: VimeoPlayerClientProps) {
  const enhancedRef = useRef<boolean>(false);
  const loadedRef = useRef<boolean>(false);

  useEffect(() => {
    if (enhancedRef.current) return;

    const timer = setTimeout(() => {
      // Find the iframe in the parent container
      const container = document.querySelector(`iframe[src*="${videoId}"]`)?.parentElement;
      const iframe = container?.querySelector('iframe');
      
      if (!iframe || !container) {
        console.warn('Could not find iframe to enhance for video', videoId);
        return;
      }

      try {
        // Mark as enhanced to prevent duplicate initialization
        enhancedRef.current = true;
        
        // Initialize Vimeo Player on the existing iframe
        const player = new Player(iframe);
        
        // Handle player events
        player.on('loaded', () => {
          loadedRef.current = true;
          console.log('Vimeo player enhanced for video', videoId);
          // If we previously showed an overlay, remove it
          const overlay = container.querySelector('.vimeo-dev-overlay');
          if (overlay) overlay.remove();
        });

        player.on('error', (error: any) => {
          console.error('Vimeo player error for video', videoId, ':', error);
          // In development, surface a helpful overlay when errors occur
          if (process.env.NODE_ENV === 'development') {
            showDevOverlay(container, formatError(error));
          }
        });

        // Store player reference for cleanup
        (iframe as any)._vimeoPlayer = player;

        // In development, if the player hasn't loaded after a few seconds, hint possible causes
        if (process.env.NODE_ENV === 'development') {
          setTimeout(() => {
            if (!loadedRef.current) {
              showDevOverlay(container, 'Video did not load. Check CSP and Vimeo domain privacy settings.');
            }
          }, 3500);
        }

      } catch (error) {
        console.warn('Failed to enhance Vimeo player for video', videoId, ':', error);
        enhancedRef.current = false;
        if (process.env.NODE_ENV === 'development' && container) {
          showDevOverlay(container, 'Failed to initialize Vimeo player.');
        }
      }
    }, 100); // Small delay to ensure iframe is rendered

    return () => {
      clearTimeout(timer);
      // Cleanup is handled by the iframe's _vimeoPlayer reference
    };
  }, [videoId]);

  // This component doesn't render anything - it just enhances the existing iframe
  return null;
}

function showDevOverlay(container: Element, message: string) {
  // Avoid duplicate overlays
  if (container.querySelector('.vimeo-dev-overlay')) return;

  const overlay = document.createElement('div');
  overlay.className = 'vimeo-dev-overlay';
  overlay.style.position = 'absolute';
  overlay.style.inset = '0';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.background = 'rgba(0,0,0,0.35)';
  overlay.style.color = '#fff';
  overlay.style.zIndex = '3';
  overlay.style.fontSize = '14px';
  overlay.style.textAlign = 'center';
  overlay.style.padding = '12px';
  overlay.style.backdropFilter = 'blur(2px)';

  overlay.innerHTML = `
    <div style="max-width: 640px;">
      <strong>Vimeo preview hint</strong><br/>
      ${message}<br/>
      Ensure Content-Security-Policy allows frame-src https://player.vimeo.com and that your Vimeo video privacy includes localhost.
    </div>
  `;

  container.appendChild(overlay);
}

function formatError(error: any): string {
  try {
    if (!error) return 'Unknown error.';
    if (typeof error === 'string') return error;
    if (error && error.name) return `${error.name}: ${error.message || 'No details.'}`;
    return JSON.stringify(error);
  } catch {
    return 'Unknown error.';
  }
}
'use client';
import { useEffect, useRef } from 'react';

interface Issue {
  id: string;
  reference_number: string;
  category: string;
  subcategory: string;
  location_lat: number | null;
  location_lng: number | null;
  location_address: string;
  status: string;
}

interface Props {
  issues: Issue[];
}

export default function FeedMap({ issues }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || !mapRef.current) return;

    function initMap() {
      const map = new google.maps.Map(mapRef.current!, {
        center: { lat: 64.8378, lng: -147.7164 },
        zoom: 11,
        mapTypeControl: false,
        streetViewControl: false,
      });

      issues
        .filter(i => i.location_lat && i.location_lng)
        .forEach(issue => {
          const marker = new google.maps.Marker({
            position: { lat: issue.location_lat!, lng: issue.location_lng! },
            map,
            title: `${issue.category} — ${issue.subcategory}`,
          });

          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="max-width:200px;font-family:Arial,sans-serif">
                <p style="font-weight:bold;margin:0 0 4px">${issue.category}</p>
                <p style="margin:0 0 4px;font-size:12px;color:#555">${issue.subcategory}</p>
                <p style="margin:0 0 6px;font-size:11px;color:#777">${issue.reference_number}</p>
                <a href="/track/${issue.reference_number}" style="font-size:12px;color:#1B3A6B">View report →</a>
              </div>
            `,
          });

          marker.addListener('click', () => infoWindow.open(map, marker));
        });
    }

    if ((window as any).google?.maps) {
      initMap();
    } else {
      (window as any).__gm_init_feed = initMap;
      if (!document.querySelector('script[src*="maps.googleapis.com"]')) {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=__gm_init_feed`;
        script.async = true;
        document.head.appendChild(script);
      } else {
        // Script loading but not yet ready — set callback
        (window as any).__gm_init_feed = initMap;
      }
    }
  }, [issues]);

  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="h-96 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center text-sm text-gray-400">
        Map requires Google Maps API key
      </div>
    );
  }

  return <div ref={mapRef} className="h-96 rounded-lg border border-gray-200 overflow-hidden" />;
}

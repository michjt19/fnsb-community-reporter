'use client';
import { useEffect, useRef, useState } from 'react';
import { ReportDraft } from './ReportForm';

interface Props {
  draft: ReportDraft;
  onNext: (updates: Partial<ReportDraft>) => void;
  onBack: () => void;
}

export default function StepLocation({ draft, onNext, onBack }: Props) {
  const [address, setAddress] = useState(draft.locationAddress ?? '');
  const [lat, setLat] = useState(draft.locationLat ?? 64.8378); // Fairbanks default
  const [lng, setLng] = useState(draft.locationLng ?? -147.7164);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey || typeof window === 'undefined') return;

    if (!(window as any).google?.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places&callback=__gm_init`;
      script.async = true;
      (window as any).__gm_init = () => setMapReady(true);
      document.head.appendChild(script);
    } else {
      setMapReady(true);
    }
  }, []);

  useEffect(() => {
    if (!mapReady || !mapRef.current || !inputRef.current) return;

    const map = new google.maps.Map(mapRef.current, {
      center: { lat, lng },
      zoom: 13,
      mapTypeControl: false,
      streetViewControl: false,
    });
    mapInstanceRef.current = map;

    const marker = new google.maps.Marker({
      position: { lat, lng },
      map,
      draggable: true,
    });
    markerRef.current = marker;

    marker.addListener('dragend', () => {
      const pos = marker.getPosition();
      if (pos) {
        setLat(pos.lat());
        setLng(pos.lng());
      }
    });

    const ac = new google.maps.places.Autocomplete(inputRef.current!, {
      componentRestrictions: { country: 'us' },
      fields: ['formatted_address', 'geometry'],
    });
    autocompleteRef.current = ac;

    ac.addListener('place_changed', () => {
      const place = ac.getPlace();
      if (place.geometry?.location) {
        const newLat = place.geometry.location.lat();
        const newLng = place.geometry.location.lng();
        setAddress(place.formatted_address ?? '');
        setLat(newLat);
        setLng(newLng);
        map.panTo({ lat: newLat, lng: newLng });
        marker.setPosition({ lat: newLat, lng: newLng });
      }
    });
  }, [mapReady]);

  const isValid = address.trim().length > 5;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Where is the issue located?</h2>
        <p className="text-sm text-gray-500">Search for the address or drag the map pin to the exact location.</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
        <input
          ref={inputRef}
          type="text"
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="Start typing an address in Fairbanks..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Map */}
      {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ? (
        <div className="h-64 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center text-sm text-gray-400">
          Map requires Google Maps API key
        </div>
      ) : (
        <div ref={mapRef} className="h-64 rounded-lg border border-gray-200 overflow-hidden" />
      )}

      <div className="flex gap-3">
        <button onClick={onBack} className="flex-1 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 font-medium hover:bg-gray-50">
          Back
        </button>
        <button
          disabled={!isValid}
          onClick={() => onNext({ locationAddress: address.trim(), locationLat: lat, locationLng: lng })}
          className="flex-1 rounded-lg bg-primary px-6 py-3 text-white font-medium disabled:opacity-40 hover:bg-primary/90"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

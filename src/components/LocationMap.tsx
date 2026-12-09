import { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

function BusinessLocationMarker() {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={SITE_CONFIG.map.center}
        title={SITE_CONFIG.brandName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#183D35"
          borderColor="#122F29"
          glyphColor="#D5B77A"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-left">
            <p className="font-display text-sm font-bold text-[#183D35]">
              {SITE_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#565B56]">
              {SITE_CONFIG.map.isPlaceholderLocation
                ? 'Regional map view. Configure exact business coordinates in siteConfig.ts or .env.'
                : SITE_CONFIG.contact.address}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface LocationMapProps {
  quotaExceeded?: boolean;
}

export function LocationMap({ quotaExceeded = false }: LocationMapProps) {
  const externalMapUrl = SITE_CONFIG.map.isPlaceholderLocation
    ? 'https://www.google.com/maps'
    : `https://www.google.com/maps/search/?api=1&query=${SITE_CONFIG.map.center.lat},${SITE_CONFIG.map.center.lng}`;

  return (
    <div className="overflow-hidden rounded-lg border border-[#242824]/10 bg-[#FCFBF8]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242824]/10 px-5 py-4">
        <div>
          <h3 className="font-display text-base font-semibold text-[#242824]">
            Location Map
          </h3>
          <p className="mt-0.5 text-xs text-[#565B56]">
            {SITE_CONFIG.map.isPlaceholderLocation
              ? 'Placeholder coordinates active — update VITE_MAP_LAT and VITE_MAP_LNG with your facility location.'
              : SITE_CONFIG.contact.address}
          </p>
        </div>
        <a
          href={externalMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#183D35] transition-colors hover:text-[#122F29] whitespace-nowrap"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {!GOOGLE_MAPS_API_KEY || quotaExceeded ? (
        <div className="flex h-[360px] w-full flex-col items-center justify-center gap-3 bg-[#F5F3ED] p-6 text-center">
          <MapPin className="h-8 w-8 text-[#183D35]" aria-hidden="true" />
          <p className="font-display text-base font-semibold text-[#242824]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="max-w-md text-sm leading-relaxed text-[#565B56]">
            {quotaExceeded
              ? 'Interactive map tiles are temporarily unavailable due to Google Maps quota limits. You can still view directions directly on Google Maps.'
              : 'Configure VITE_GOOGLE_MAPS_API_KEY to enable the interactive Google Map view.'}
          </p>
          <a
            href={externalMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#183D35] px-4 py-2 text-sm font-medium text-[#183D35] transition-colors hover:bg-[#183D35] hover:text-[#F5F3ED]"
          >
            View on Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <div className="h-[360px] w-full">
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            libraries={['marker']}
            language="en"
            region="IN"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={SITE_CONFIG.map.center}
              defaultZoom={SITE_CONFIG.map.zoom}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <BusinessLocationMarker />
            </GoogleMap>
          </APIProvider>
        </div>
      )}
    </div>
  );
}

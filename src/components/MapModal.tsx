import React from 'react';
import { ExternalLink, MapPin, Navigation, Phone, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface MapModalProps {
  open: boolean;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  const { venue } = WEDDING_CONFIG;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Venue Location and Directions"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card wide">
        <div className="popup-header">
          <div>
            <div className="popup-kicker">
              <MapPin size={12} />
              Venue &amp; Directions
            </div>
            <h2 className="popup-title">{venue.name}</h2>
            <p className="popup-subtitle">{venue.landmark}</p>
          </div>
          <button type="button" className="popup-close" onClick={onClose} aria-label="Close venue map">
            <X size={16} />
          </button>
        </div>

        <div className="ornament-line">
          <span className="ornament-diamond" />
        </div>

        <div className="popup-meta" style={{ margin: '10px 0' }}>
          <div className="popup-meta-row">
            <MapPin size={14} />
            <span>
              {venue.addressLine1}, {venue.addressLine2}
            </span>
          </div>
          <div className="popup-meta-row">
            <Phone size={14} />
            <span>{venue.phone}</span>
          </div>
        </div>

        <div className="map-frame-wrap">
          <iframe
            title={`Google Maps preview of ${venue.name}`}
            src={venue.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          <a
            href={venue.googleMapsOpenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="utility-btn primary"
            style={{ textDecoration: 'none', flex: 1, justifyContent: 'center', padding: '11px 16px' }}
          >
            <ExternalLink size={14} />
            Open in Google Maps
          </a>
          <a
            href={venue.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="utility-btn"
            style={{ textDecoration: 'none', flex: 1, justifyContent: 'center', padding: '11px 16px' }}
          >
            <Navigation size={14} />
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
};

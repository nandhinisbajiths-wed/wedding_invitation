import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, X, Heart } from 'lucide-react';
import { WEDDING_CONFIG, type WeddingEventConfig } from '../config/weddingConfig';
import { CountdownWidget } from './CountdownWidget';

interface EventPopupProps {
  event: WeddingEventConfig | null;
  visible: boolean;
  onClose: () => void;
  onOpenRsvp: () => void;
  onOpenMap: () => void;
}

export const EventPopup: React.FC<EventPopupProps> = ({
  event,
  visible,
  onClose,
  onOpenRsvp,
  onOpenMap,
}) => {
  // Keep last rendered event during exit transition so animation is buttery smooth
  const [renderedEvent, setRenderedEvent] = React.useState<WeddingEventConfig | null>(event);

  React.useEffect(() => {
    if (event) {
      setRenderedEvent(event);
    }
  }, [event]);

  if (!renderedEvent) return null;

  const isMarriage = renderedEvent.id === 'marriage';
  const placementClass = `placement-${renderedEvent.popupPlacement}`;

  return (
    <aside
      className={`event-popup ${placementClass} ${visible && event ? '' : 'is-hidden'}`}
      role="dialog"
      aria-live="polite"
      aria-label={renderedEvent.title}
    >
      <div className="popup-header">
        <div>
          <div className="popup-kicker">
            <Sparkles size={12} />
            Event 0{renderedEvent.order} · {renderedEvent.label}
          </div>
          <h2 className="popup-title">{renderedEvent.title}</h2>
          <p className="popup-subtitle">{renderedEvent.subtitle}</p>
        </div>
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label={`Close ${renderedEvent.title} details`}
        >
          <X size={16} />
        </button>
      </div>

      <div className="ornament-line">
        <span className="ornament-diamond" />
      </div>

      {isMarriage && (
        <>
          <div className="popup-couple-names">
            <strong>
              {WEDDING_CONFIG.couple.groom} &amp; {WEDDING_CONFIG.couple.bride}
            </strong>
            <span>
              {WEDDING_CONFIG.couple.groomFullName} · {WEDDING_CONFIG.couple.brideFullName}
            </span>
          </div>
          <CountdownWidget compact />
        </>
      )}

      <div className="popup-meta">
        <div className="popup-meta-row">
          <Calendar size={14} />
          <span>{renderedEvent.date}</span>
        </div>
        <div className="popup-meta-row">
          <Clock size={14} />
          <span>{renderedEvent.time}</span>
        </div>
        <div className="popup-meta-row">
          <MapPin size={14} />
          <span>{renderedEvent.venue}</span>
        </div>
      </div>

      <p className="popup-desc">{renderedEvent.description}</p>

      <ul className="popup-highlights">
        {renderedEvent.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        style={{
          marginTop: 11,
          fontSize: 11.5,
          color: 'var(--ice-silver-muted)',
          borderTop: '1px solid rgba(221, 227, 232, 0.14)',
          paddingTop: 9,
        }}
      >
        <strong style={{ color: 'var(--marigold-soft)', fontWeight: 500 }}>Attire:</strong>{' '}
        {renderedEvent.dressCode}
      </div>

      {isMarriage && (
        <div className="popup-actions">
          <button
            type="button"
            className="utility-btn primary"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={onOpenRsvp}
          >
            <Heart size={14} />
            Confirm RSVP
          </button>
          <button
            type="button"
            className="utility-btn"
            style={{ justifyContent: 'center' }}
            onClick={onOpenMap}
          >
            <MapPin size={14} />
            Venue Map
          </button>
        </div>
      )}
    </aside>
  );
};

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Heart, Users, X, AlertCircle } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface RsvpModalProps {
  open: boolean;
  onClose: () => void;
}

interface SummaryData {
  totalResponses: number;
  totalGuests: number;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{
    name: string;
    attending: 'yes' | 'no';
    guestCount: number;
    id: number;
  } | null>(null);
  const [summary, setSummary] = useState<SummaryData | null>(null);

  useEffect(() => {
    if (!open) return;
    fetch('/api/rsvp/summary')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.totalGuests === 'number') {
          setSummary({ totalResponses: data.totalResponses, totalGuests: data.totalGuests });
        }
      })
      .catch(() => {
        // Silent summary fetch failure — submission form will surface explicit errors
      });
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name so our families can welcome you.');
      return;
    }

    if (attending === 'yes' && (guestCount < 1 || guestCount > 12)) {
      setError('Please select between 1 and 12 guests.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          attending,
          guestCount: attending === 'yes' ? Number(guestCount) : 0,
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not record your RSVP. Please try again.');
      }

      setConfirmed({
        id: data.id,
        name: data.name,
        attending: data.attending,
        guestCount: data.guestCount,
      });
      if (data.summary) {
        setSummary(data.summary);
      }
      setName('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the RSVP server. Ensure the backend is running.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding RSVP"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="popup-header">
          <div>
            <div className="popup-kicker">
              <Heart size={12} />
              Kindly Respond
            </div>
            <h2 className="popup-title">RSVP — {WEDDING_CONFIG.couple.headline}</h2>
            <p className="popup-subtitle">{WEDDING_CONFIG.dates.displayDate}</p>
          </div>
          <button type="button" className="popup-close" onClick={onClose} aria-label="Close RSVP">
            <X size={16} />
          </button>
        </div>

        <div className="ornament-line">
          <span className="ornament-diamond" />
        </div>

        {summary && summary.totalResponses > 0 && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              color: 'var(--marigold-soft)',
              padding: '6px 12px',
              borderRadius: 999,
              background: 'rgba(234, 170, 0, 0.12)',
              border: '1px solid rgba(234, 170, 0, 0.28)',
              marginBottom: 14,
            }}
          >
            <Users size={13} />
            {summary.totalGuests} guests confirmed across {summary.totalResponses} responses
          </div>
        )}

        {confirmed ? (
          <div style={{ textAlign: 'center', padding: '18px 8px' }}>
            <CheckCircle2
              size={48}
              style={{ color: 'var(--marigold)', margin: '0 auto 12px', display: 'block' }}
            />
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 22, margin: '0 0 8px' }}>
              {confirmed.attending === 'yes'
                ? 'We Cannot Wait to Welcome You!'
                : 'Thank You for Sending Your Blessings'}
            </h3>
            <p style={{ color: 'var(--ice-silver-soft)', fontSize: 14, lineHeight: 1.6 }}>
              {confirmed.attending === 'yes'
                ? `Thank you, ${confirmed.name}. Your RSVP for ${confirmed.guestCount} ${
                    confirmed.guestCount === 1 ? 'guest' : 'guests'
                  } has been saved to our celebration registry (Ref #${confirmed.id}).`
                : `Thank you, ${confirmed.name}. We will miss your presence, and your warm wishes mean the world to our families (Ref #${confirmed.id}).`}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
              <button
                type="button"
                className="utility-btn"
                onClick={() => setConfirmed(null)}
              >
                Submit Another RSVP
              </button>
              <button type="button" className="utility-btn primary" onClick={onClose}>
                Return to Venue
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="rsvp-name">Guest Name *</label>
              <input
                id="rsvp-name"
                type="text"
                className="form-input"
                placeholder="e.g., Ramesh & Priya Narayanan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
              />
            </div>

            <div className="form-field">
              <label>Attendance Confirmation *</label>
              <div className="attendance-toggle">
                <button
                  type="button"
                  className={`attendance-option ${attending === 'yes' ? 'selected' : ''}`}
                  onClick={() => setAttending('yes')}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  className={`attendance-option ${attending === 'no' ? 'selected' : ''}`}
                  onClick={() => setAttending('no')}
                >
                  Unable to Attend
                </button>
              </div>
            </div>

            {attending === 'yes' && (
              <div className="form-field">
                <label htmlFor="rsvp-guests">Number of Guests (including you)</label>
                <input
                  id="rsvp-guests"
                  type="number"
                  min={1}
                  max={12}
                  className="form-input"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
                />
              </div>
            )}

            <div className="form-field">
              <label htmlFor="rsvp-msg">Blessings &amp; Optional Message</label>
              <textarea
                id="rsvp-msg"
                rows={3}
                className="form-textarea"
                placeholder="Share a warm wish or any dietary note for our Sadhya feast..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
              />
            </div>

            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: 'rgba(200, 56, 75, 0.2)',
                  border: '1px solid rgba(255, 130, 145, 0.45)',
                  color: '#ffd6dc',
                  fontSize: 12.5,
                  marginBottom: 14,
                }}
              >
                <AlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button
                type="submit"
                className="utility-btn primary"
                disabled={submitting}
                style={{ flex: 1, justifyContent: 'center', padding: '12px 16px' }}
              >
                {submitting ? 'Saving RSVP...' : 'Send RSVP'}
              </button>
              <button
                type="button"
                className="utility-btn"
                onClick={onClose}
                style={{ padding: '12px 16px' }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

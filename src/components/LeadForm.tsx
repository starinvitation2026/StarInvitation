import { FormEvent, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildLeadWebhookPayload,
  LeadFormErrors,
  LeadFormValues,
  normalizeIndianMobile,
  saveLeadToSessionStorage,
  sendLeadToWebhook,
  trackGoogleAdsConversion,
  validateLeadForm,
} from '../utils/leadForm';

interface LeadFormProps {
  selectedStyle: string;
  onClearSelectedStyle: () => void;
  onSuccess: () => void;
}

export function LeadForm({
  selectedStyle,
  onClearSelectedStyle,
  onSuccess,
}: LeadFormProps) {
  const [mobile, setMobile] = useState('');
  const [brideName, setBrideName] = useState('');
  const [groomName, setGroomName] = useState('');
  const [weddingDateLocation, setWeddingDateLocation] = useState('');
  const [otherRequirements, setOtherRequirements] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const candidate: LeadFormValues = {
      mobile,
      brideName,
      groomName,
      weddingDateLocation,
      otherRequirements,
      preferredStyle: selectedStyle || undefined,
    };

    const validationErrors = validateLeadForm(candidate);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    const normalizedValues: LeadFormValues = {
      mobile: normalizeIndianMobile(candidate.mobile),
      brideName: candidate.brideName.trim(),
      groomName: candidate.groomName.trim(),
      weddingDateLocation: candidate.weddingDateLocation.trim(),
      otherRequirements: candidate.otherRequirements?.trim() ?? '',
      preferredStyle: candidate.preferredStyle,
    };

    const payload = buildLeadWebhookPayload(normalizedValues);

    // 1. Persist payload in sessionStorage for /thank-you summary & WhatsApp link
    saveLeadToSessionStorage({
      ...payload,
      preferredStyle: normalizedValues.preferredStyle,
    });

    // 2. Fire Google Ads Conversion Tracking hook if configured
    trackGoogleAdsConversion(normalizedValues);

    // 3. Fire non-blocking Make.com webhook POST with keepalive: true
    void sendLeadToWebhook(payload);

    // 4. Navigate immediately to /thank-you without waiting on webhook response
    onSuccess();
  }

  return (
    <form
      id="lead-form"
      onSubmit={handleSubmit}
      noValidate
      className="scroll-mt-20 rounded-xl border border-[#E6DACB] bg-white p-5 sm:p-7"
    >
      <div className="mb-4 sm:mb-5">
        <h2 className="font-display text-2xl font-semibold text-[#241715] sm:text-[1.85rem]">
          Get Demo &amp; Details
        </h2>
        <p className="mt-1 text-xs text-[#5C4A46] sm:text-sm">
          Quick 15-second inquiry · No spam, direct WhatsApp reply.
        </p>
        {selectedStyle ? (
          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E6DACB] pt-2.5 text-xs">
            <span className="text-[#5C4A46]">
              Design selected:{' '}
              <strong className="font-semibold text-[#6B1D2A]">{selectedStyle}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSelectedStyle}
              className="cursor-pointer font-medium text-[#5C4A46] underline underline-offset-2 hover:text-[#241715]"
            >
              Clear
            </button>
          </div>
        ) : null}
      </div>

      <div className="space-y-3.5 sm:space-y-4">
        {/* Field 1: Mobile / WhatsApp Number */}
        <div>
          <label
            htmlFor="lead-mobile"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Mobile / WhatsApp Number <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 select-none text-sm font-medium text-[#5C4A46]"
            >
              +91
            </span>
            <input
              id="lead-mobile"
              name="mobile"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel-national"
              placeholder="98765 43210"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
              }}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'error-mobile' : undefined}
              className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 py-2.5 pr-3.5 pl-12 text-base tabular-nums text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
                errors.mobile
                  ? 'border-[#A62639] focus:outline-[#A62639]'
                  : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
              }`}
            />
          </div>
          {errors.mobile ? (
            <p id="error-mobile" role="alert" className="mt-1.5 text-xs font-medium text-[#A62639]">
              {errors.mobile}
            </p>
          ) : null}
        </div>

        {/* Field 2: Bride Name (with Parents' Name) */}
        <div>
          <label
            htmlFor="lead-bride-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Bride Name (with Parents&apos; Name){' '}
            <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-bride-name"
            name="brideName"
            type="text"
            required
            placeholder="e.g. Ananya (D/o Rajesh & Sunita Verma)"
            value={brideName}
            onChange={(e) => {
              setBrideName(e.target.value);
              if (errors.brideName) setErrors((prev) => ({ ...prev, brideName: undefined }));
            }}
            aria-invalid={Boolean(errors.brideName)}
            aria-describedby={errors.brideName ? 'error-bride-name' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.brideName
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.brideName ? (
            <p
              id="error-bride-name"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.brideName}
            </p>
          ) : null}
        </div>

        {/* Field 3: Groom Name (with Parents' Name) */}
        <div>
          <label
            htmlFor="lead-groom-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Groom Name (with Parents&apos; Name){' '}
            <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-groom-name"
            name="groomName"
            type="text"
            required
            placeholder="e.g. Rohan (S/o Anil & Meera Sharma)"
            value={groomName}
            onChange={(e) => {
              setGroomName(e.target.value);
              if (errors.groomName) setErrors((prev) => ({ ...prev, groomName: undefined }));
            }}
            aria-invalid={Boolean(errors.groomName)}
            aria-describedby={errors.groomName ? 'error-groom-name' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.groomName
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.groomName ? (
            <p
              id="error-groom-name"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.groomName}
            </p>
          ) : null}
        </div>

        {/* Field 4: Wedding Date & Location */}
        <div>
          <label
            htmlFor="lead-wedding-date-location"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Wedding Date &amp; Location{' '}
            <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-wedding-date-location"
            name="weddingDateLocation"
            type="text"
            required
            placeholder="e.g. 24 Feb 2027, Mumbai"
            value={weddingDateLocation}
            onChange={(e) => {
              setWeddingDateLocation(e.target.value);
              if (errors.weddingDateLocation) {
                setErrors((prev) => ({ ...prev, weddingDateLocation: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.weddingDateLocation)}
            aria-describedby={
              errors.weddingDateLocation ? 'error-wedding-date-location' : undefined
            }
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.weddingDateLocation
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.weddingDateLocation ? (
            <p
              id="error-wedding-date-location"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.weddingDateLocation}
            </p>
          ) : null}
        </div>

        {/* Field 5: Any Other Requirements (Optional) */}
        <div>
          <label
            htmlFor="lead-other-requirements"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Any Other Requirements
          </label>
          <textarea
            id="lead-other-requirements"
            name="otherRequirements"
            rows={2}
            placeholder="e.g. Haldi / Sangeet details, song preference, etc."
            value={otherRequirements}
            onChange={(e) => setOtherRequirements(e.target.value)}
            className="min-h-[68px] w-full resize-none rounded-lg border border-[#D9CBB9] bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:border-[#6B1D2A] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#6B1D2A]/30 sm:text-sm"
          />
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#6B1D2A] px-5 py-3 text-sm font-semibold text-[#FAF6F0] transition-colors hover:bg-[#531520] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2A]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Get Demo on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}

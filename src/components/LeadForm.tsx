import { FormEvent, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildLeadWebhookPayload,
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

interface LocalFormErrors {
  mobile?: string;
  brideName?: string;
  brideParentsName?: string;
  groomName?: string;
  groomParentsName?: string;
  weddingDate?: string;
  venue?: string;
}

export function LeadForm({
  selectedStyle,
  onClearSelectedStyle,
  onSuccess,
}: LeadFormProps) {
  const [mobile, setMobile] = useState('');
  const [brideName, setBrideName] = useState('');
  const [brideParentsName, setBrideParentsName] = useState('');
  const [groomName, setGroomName] = useState('');
  const [groomParentsName, setGroomParentsName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [venue, setVenue] = useState('');
  const [otherRequirements, setOtherRequirements] = useState('');
  const [errors, setErrors] = useState<LocalFormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedBride = brideName.trim();
    const trimmedBrideParents = brideParentsName.trim();
    const trimmedGroom = groomName.trim();
    const trimmedGroomParents = groomParentsName.trim();
    const trimmedDate = weddingDate.trim();
    const trimmedVenue = venue.trim();

    const combinedBrideName = trimmedBrideParents
      ? `${trimmedBride} (D/o ${trimmedBrideParents})`
      : trimmedBride;
    const combinedGroomName = trimmedGroomParents
      ? `${trimmedGroom} (S/o ${trimmedGroomParents})`
      : trimmedGroom;
    const combinedDateVenue =
      trimmedDate && trimmedVenue ? `${trimmedDate}, ${trimmedVenue}` : trimmedDate || trimmedVenue;

    const candidate: LeadFormValues = {
      mobile,
      brideName: combinedBrideName,
      groomName: combinedGroomName,
      weddingDateLocation: combinedDateVenue,
      otherRequirements,
      preferredStyle: selectedStyle || undefined,
    };

    const baseErrors = validateLeadForm(candidate);
    const localErrors: LocalFormErrors = {};

    if (baseErrors.mobile) {
      localErrors.mobile = baseErrors.mobile;
    }
    if (!trimmedBride) {
      localErrors.brideName = "Please enter the bride's name.";
    }
    if (!trimmedBrideParents) {
      localErrors.brideParentsName = "Please enter the bride's parents' name.";
    }
    if (!trimmedGroom) {
      localErrors.groomName = "Please enter the groom's name.";
    }
    if (!trimmedGroomParents) {
      localErrors.groomParentsName = "Please enter the groom's parents' name.";
    }
    if (!trimmedDate) {
      localErrors.weddingDate = 'Please enter the wedding date.';
    }
    if (!trimmedVenue) {
      localErrors.venue = 'Please enter the wedding venue.';
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setErrors({});

    const normalizedValues: LeadFormValues = {
      mobile: normalizeIndianMobile(candidate.mobile),
      brideName: combinedBrideName,
      groomName: combinedGroomName,
      weddingDateLocation: combinedDateVenue,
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

        {/* Field 2: Bride Name */}
        <div>
          <label
            htmlFor="lead-bride-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Bride Name <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-bride-name"
            name="brideName"
            type="text"
            required
            placeholder="e.g. Bride's full name"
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

        {/* Field 3: Bride's Parents' Name */}
        <div>
          <label
            htmlFor="lead-bride-parents-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Bride&apos;s Parents&apos; Name{' '}
            <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-bride-parents-name"
            name="brideParentsName"
            type="text"
            required
            placeholder="e.g. Father & Mother's name"
            value={brideParentsName}
            onChange={(e) => {
              setBrideParentsName(e.target.value);
              if (errors.brideParentsName) {
                setErrors((prev) => ({ ...prev, brideParentsName: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.brideParentsName)}
            aria-describedby={errors.brideParentsName ? 'error-bride-parents-name' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.brideParentsName
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.brideParentsName ? (
            <p
              id="error-bride-parents-name"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.brideParentsName}
            </p>
          ) : null}
        </div>

        {/* Field 4: Groom Name */}
        <div>
          <label
            htmlFor="lead-groom-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Groom Name <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-groom-name"
            name="groomName"
            type="text"
            required
            placeholder="e.g. Groom's full name"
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

        {/* Field 5: Groom's Parents' Name */}
        <div>
          <label
            htmlFor="lead-groom-parents-name"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Groom&apos;s Parents&apos; Name{' '}
            <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-groom-parents-name"
            name="groomParentsName"
            type="text"
            required
            placeholder="e.g. Father & Mother's name"
            value={groomParentsName}
            onChange={(e) => {
              setGroomParentsName(e.target.value);
              if (errors.groomParentsName) {
                setErrors((prev) => ({ ...prev, groomParentsName: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.groomParentsName)}
            aria-describedby={errors.groomParentsName ? 'error-groom-parents-name' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.groomParentsName
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.groomParentsName ? (
            <p
              id="error-groom-parents-name"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.groomParentsName}
            </p>
          ) : null}
        </div>

        {/* Field 6: Wedding Date */}
        <div>
          <label
            htmlFor="lead-wedding-date"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Wedding Date <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-wedding-date"
            name="weddingDate"
            type="text"
            required
            placeholder="e.g. 24 Feb 2027"
            value={weddingDate}
            onChange={(e) => {
              setWeddingDate(e.target.value);
              if (errors.weddingDate) {
                setErrors((prev) => ({ ...prev, weddingDate: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.weddingDate)}
            aria-describedby={errors.weddingDate ? 'error-wedding-date' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.weddingDate
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.weddingDate ? (
            <p
              id="error-wedding-date"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.weddingDate}
            </p>
          ) : null}
        </div>

        {/* Field 7: Venue */}
        <div>
          <label
            htmlFor="lead-venue"
            className="mb-1.5 block text-xs font-semibold text-[#241715] sm:text-sm"
          >
            Venue <span className="text-[#6B1D2A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-venue"
            name="venue"
            type="text"
            required
            placeholder="e.g. Banquet Hall / Hotel name, City"
            value={venue}
            onChange={(e) => {
              setVenue(e.target.value);
              if (errors.venue) {
                setErrors((prev) => ({ ...prev, venue: undefined }));
              }
            }}
            aria-invalid={Boolean(errors.venue)}
            aria-describedby={errors.venue ? 'error-venue' : undefined}
            className={`min-h-[46px] w-full rounded-lg border bg-[#FAF6F0]/60 px-3.5 py-2.5 text-base text-[#241715] placeholder:text-[#8E7C76] transition-colors focus:bg-white focus:outline-2 focus:outline-offset-0 sm:text-sm ${
              errors.venue
                ? 'border-[#A62639] focus:outline-[#A62639]'
                : 'border-[#D9CBB9] focus:border-[#6B1D2A] focus:outline-[#6B1D2A]/30'
            }`}
          />
          {errors.venue ? (
            <p
              id="error-venue"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#A62639]"
            >
              {errors.venue}
            </p>
          ) : null}
        </div>

        {/* Field 8: Any Other Requirements (Optional) */}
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
            placeholder="Optional: Write any special requirements here..."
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

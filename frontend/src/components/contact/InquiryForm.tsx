import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { toast } from 'sonner';
import { companyConfig } from '@/config/companyConfig';
import { productCategories } from '@/data/products';
import { normalizeApiError, submitWebsiteInquiry } from '@/services/api';
import type { InquiryType } from '@/types';
import { cn } from '@/utils/cn';

const inquiryProductOptions = productCategories.filter(
  (category) => category !== 'All Categories',
);

const inquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your company or organization name.')
    .max(120, 'Company name must be under 120 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid business email address.'),
  phoneNumber: z
    .string()
    .trim()
    .min(7, 'Please enter a valid contact phone number.')
    .max(25, 'Phone number appears too long.')
    .regex(/^[+\d\s().-]+$/, 'Phone number contains invalid characters.'),
  inquiryType: z.enum([
    'General Inquiry',
    'Product Inquiry',
    'Manufacturing Inquiry',
    'Business Partnership',
    'Other',
  ]),
  productOrService: z.string().trim().max(160).optional(),
  subject: z.string().trim().max(160).optional(),
  message: z
    .string()
    .trim()
    .min(15, 'Please provide details about your requirement (minimum 15 characters).')
    .max(3000, 'Message must be under 3000 characters.'),
  websiteHoneypot: z.string().max(0).optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

interface InquiryFormProps {
  defaultInquiryType?: InquiryType;
  defaultProductOrService?: string;
  defaultSubject?: string;
  compactHeader?: boolean;
  title?: string;
  subtitle?: string;
}

export function InquiryForm({
  defaultInquiryType = 'General Inquiry',
  defaultProductOrService = '',
  defaultSubject = '',
  compactHeader = false,
  title = 'Send Us an Inquiry',
  subtitle = 'Share your product, bulk supply, or manufacturing requirements. Inquiries are routed directly to our Company Management System.',
}: InquiryFormProps) {
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'submitting' }
    | { status: 'success'; message: string; reference?: string }
    | { status: 'error'; message: string; isUnavailable?: boolean }
  >({ status: 'idle' });

  const lastSubmittedSignatureRef = useRef<{ signature: string; timestamp: number } | null>(
    null,
  );
  const abortControllerRef = useRef<AbortController | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phoneNumber: '',
      inquiryType: defaultInquiryType,
      productOrService: defaultProductOrService,
      subject: defaultSubject,
      message: '',
      websiteHoneypot: '',
    },
  });

  useEffect(() => {
    setValue('inquiryType', defaultInquiryType);
  }, [defaultInquiryType, setValue]);

  useEffect(() => {
    if (defaultProductOrService) {
      setValue('productOrService', defaultProductOrService);
    }
  }, [defaultProductOrService, setValue]);

  useEffect(() => {
    if (defaultSubject) {
      setValue('subject', defaultSubject);
    }
  }, [defaultSubject, setValue]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const onSubmit = async (values: InquiryFormValues) => {
    // Honeypot anti-spam trap: silently reject automated bots without pretending success
    if (values.websiteHoneypot && values.websiteHoneypot.length > 0) {
      setSubmitState({
        status: 'error',
        message: 'Submission blocked by automated anti-spam verification.',
      });
      return;
    }

    const derivedSubject =
      values.subject?.trim() ||
      (values.productOrService?.trim()
        ? `Inquiry: ${values.productOrService.trim()}`
        : `${values.inquiryType} — ${values.companyName}`);

    // Duplicate submission prevention (60-second cooldown on identical payload)
    const signature = JSON.stringify({
      email: values.email.toLowerCase(),
      inquiryType: values.inquiryType,
      subject: derivedSubject.toLowerCase(),
      message: values.message.toLowerCase(),
    });

    if (
      lastSubmittedSignatureRef.current &&
      lastSubmittedSignatureRef.current.signature === signature &&
      Date.now() - lastSubmittedSignatureRef.current.timestamp < 60_000
    ) {
      setSubmitState({
        status: 'error',
        message:
          'This exact inquiry was already submitted recently. Please wait a moment before sending another identical request.',
      });
      toast.warning('Duplicate inquiry prevented.');
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setSubmitState({ status: 'submitting' });

    try {
      const response = await submitWebsiteInquiry(
        {
          fullName: values.fullName,
          companyName: values.companyName,
          email: values.email,
          phoneNumber: values.phoneNumber,
          inquiryType: values.inquiryType,
          productOrService: values.productOrService || undefined,
          subject: derivedSubject,
          message: values.message,
        },
        controller.signal,
      );

      lastSubmittedSignatureRef.current = { signature, timestamp: Date.now() };
      const successMsg =
        response?.message ||
        'Your inquiry has been recorded successfully. Our team will review your requirements and respond.';
      const reference = response?.referenceNumber || response?.inquiryId;

      setSubmitState({
        status: 'success',
        message: successMsg,
        reference,
      });
      toast.success('Inquiry submitted successfully.');
      reset({
        fullName: '',
        companyName: '',
        email: '',
        phoneNumber: '',
        inquiryType: defaultInquiryType,
        productOrService: '',
        subject: '',
        message: '',
        websiteHoneypot: '',
      });
    } catch (error) {
      const normalized = normalizeApiError(error);
      if (normalized.code === 'ABORTED') return;

      if (normalized.fieldErrors) {
        Object.entries(normalized.fieldErrors).forEach(([field, msg]) => {
          if (field in values) {
            setError(field as keyof InquiryFormValues, { message: msg });
          }
        });
      }

      const isUnavailable =
        normalized.code === 'NETWORK_ERROR' || normalized.code === 'NOT_FOUND';

      setSubmitState({
        status: 'error',
        isUnavailable,
        message: isUnavailable
          ? `The online inquiry API (/api/website/inquiries) is currently unavailable or unreachable. Your inquiry was NOT sent—please reach out directly via ${companyConfig.contact.emailDisplay} or ${companyConfig.contact.phoneDisplay}.`
          : normalized.message,
      });
      toast.error(
        isUnavailable
          ? 'Inquiry service unavailable — unable to reach backend API.'
          : normalized.message,
      );
    }
  };

  const isSubmitting = submitState.status === 'submitting';
  const hasCustomPrefill = Boolean(
    defaultProductOrService &&
      !(inquiryProductOptions as readonly string[]).includes(defaultProductOrService),
  );

  const inputBaseClass =
    'mt-1.5 block w-full rounded-md border border-[#D1E7DD] bg-white px-3.5 py-2.5 text-sm text-[#0F231A] placeholder:text-slate-400 transition-colors focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#15803D]/20 disabled:bg-[#F0FDF4]';

  return (
    <div className="rounded-xl border border-[#D1E7DD] bg-white p-6 shadow-card sm:p-8">
      {!compactHeader && (
        <div className="mb-6 border-b border-[#D1E7DD] pb-5">
          <h2 className="text-2xl font-bold text-[#0F231A]">{title}</h2>
          <p className="mt-1.5 text-sm text-[#4A5E53]">{subtitle}</p>
        </div>
      )}

      {submitState.status === 'success' && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="text-sm">
            <div className="font-bold">Inquiry Submitted</div>
            <p className="mt-1">{submitState.message}</p>
            {submitState.reference && (
              <p className="mt-1.5 font-mono text-xs text-emerald-800">
                Reference ID: {submitState.reference}
              </p>
            )}
          </div>
        </div>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className={cn(
            'mb-6 flex items-start gap-3 rounded-lg border p-4 text-sm',
            submitState.isUnavailable
              ? 'border-amber-200 bg-amber-50 text-amber-950'
              : 'border-red-200 bg-red-50 text-red-950',
          )}
        >
          {submitState.isUnavailable ? (
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          )}
          <div>
            <div className="font-bold">
              {submitState.isUnavailable
                ? 'Inquiry Submission Temporarily Unavailable'
                : 'Unable to Submit Inquiry'}
            </div>
            <p className="mt-1 leading-relaxed">{submitState.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Hidden Honeypot Anti-Spam Field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteHoneypot">Leave this field blank</label>
          <input
            id="websiteHoneypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('websiteHoneypot')}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Your full name"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.fullName)}
              className={cn(inputBaseClass, errors.fullName && 'border-red-400')}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="companyName" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
              Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="companyName"
              type="text"
              placeholder="Organization or business name"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.companyName)}
              className={cn(inputBaseClass, errors.companyName && 'border-red-400')}
              {...register('companyName')}
            />
            {errors.companyName && (
              <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
              Business Email <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              className={cn(inputBaseClass, errors.email && 'border-red-400')}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id="phoneNumber"
              type="tel"
              placeholder="+1 (555) 000-0000"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.phoneNumber)}
              className={cn(inputBaseClass, errors.phoneNumber && 'border-red-400')}
              {...register('phoneNumber')}
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-xs text-red-600">{errors.phoneNumber.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="productOrService" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
            Product Category
          </label>
          <select
            id="productOrService"
            disabled={isSubmitting}
            className={inputBaseClass}
            {...register('productOrService')}
          >
            <option value="">Select a product category</option>
            {hasCustomPrefill && (
              <option value={defaultProductOrService}>{defaultProductOrService}</option>
            )}
            {inquiryProductOptions.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#0F231A]">
            Requirement Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Describe product grades, required bag/bucket quantities, application surfaces, or dealership requirements..."
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.message)}
            className={cn(inputBaseClass, errors.message && 'border-red-400')}
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          )}
        </div>

        {companyConfig.integrations.captchaProvider !== 'none' &&
          companyConfig.integrations.captchaSiteKey && (
            <div className="rounded-md border border-[#D1E7DD] bg-[#F0FDF4] p-3 text-xs text-[#4A5E53]">
              Anti-spam CAPTCHA protection ({companyConfig.integrations.captchaProvider}) is enabled
              for this endpoint.
            </div>
          )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#4A5E53]">
            Protected against duplicate submissions and automated spam.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#14532D] px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Inquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Inquiry</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

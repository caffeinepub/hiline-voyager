import { useState } from 'react';
import { ServiceType } from '../backend';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, CheckCircle } from 'lucide-react';

interface FormState {
  fullName: string;
  whatsappNumber: string;
  email: string;
  serviceRequired: ServiceType | '';
  arrivalDate: string;
  arrivalTime: string;
  pickupLocation: string;
  dropLocation: string;
  numberOfGuests: string;
  additionalNotes: string;
}

const initialForm: FormState = {
  fullName: '',
  whatsappNumber: '',
  email: '',
  serviceRequired: '',
  arrivalDate: '',
  arrivalTime: '',
  pickupLocation: '',
  dropLocation: '',
  numberOfGuests: '',
  additionalNotes: '',
};

const serviceOptions = [
  { value: ServiceType.airportTransfer, label: 'Airport Transfer' },
  { value: ServiceType.privateChauffeur, label: 'Private Chauffeur' },
  { value: ServiceType.desertExperience, label: 'Desert Experience' },
  { value: ServiceType.yachtCharter, label: 'Yacht Charter' },
];

const serviceLabels: Record<ServiceType, string> = {
  [ServiceType.airportTransfer]: 'Airport Transfer',
  [ServiceType.privateChauffeur]: 'Private Chauffeur',
  [ServiceType.desertExperience]: 'Desert Experience',
  [ServiceType.yachtCharter]: 'Yacht Charter',
};

const WEB3FORMS_ACCESS_KEY = 'a776792c-b4a2-4639-94bb-b7fdb1e1b449';
const RECIPIENT_EMAIL = 'hilinevoyager@gmail.com';

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!form.whatsappNumber.trim()) newErrors.whatsappNumber = 'WhatsApp number is required.';
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.serviceRequired) newErrors.serviceRequired = 'Please select a service.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsPending(true);
    setSubmitError(null);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        to: RECIPIENT_EMAIL,
        subject: `New Enquiry from ${form.fullName.trim()} — Hiline Voyager`,
        'Full Name': form.fullName.trim(),
        'WhatsApp Number': form.whatsappNumber.trim(),
        'Email Address': form.email.trim(),
        'Service Required': form.serviceRequired ? serviceLabels[form.serviceRequired as ServiceType] : '',
        'Arrival Date': form.arrivalDate || 'Not specified',
        'Arrival Time': form.arrivalTime || 'Not specified',
        'Pickup Location': form.pickupLocation.trim() || 'Not specified',
        'Drop Location': form.dropLocation.trim() || 'Not specified',
        'Number of Guests': form.numberOfGuests || 'Not specified',
        'Additional Notes': form.additionalNotes.trim() || 'None',
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        setForm(initialForm);
      } else {
        setSubmitError(
          result.message ||
            'Something went wrong. Please try again or contact us via WhatsApp.'
        );
      }
    } catch {
      setSubmitError(
        'Unable to send your enquiry. Please try again or reach us directly via WhatsApp.'
      );
    } finally {
      setIsPending(false);
    }
  };

  const inputClass =
    'bg-input border-border text-foreground placeholder:text-muted-foreground/50 font-sans text-sm font-light focus:ring-1 focus:ring-ring focus:border-ring rounded-none h-11 transition-colors duration-200';

  const labelClass = 'font-sans text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1.5 block';

  return (
    <section id="booking" className="py-24 md:py-32 bg-background">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-18">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-beige mb-4">
            Get in Touch
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
            Enquiry
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-border" />
            <div className="w-1 h-1 rounded-full bg-accent" />
            <div className="h-px w-16 bg-border" />
          </div>
          <p className="font-sans text-sm font-light text-muted-foreground max-w-md mx-auto leading-relaxed">
            Share your requirements and our coordination team will be in touch to confirm arrangements.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-16 px-8 border border-border">
            <CheckCircle size={32} strokeWidth={1} className="text-beige mx-auto mb-6" />
            <p className="font-serif text-2xl md:text-3xl text-foreground mb-4">
              Thank you.
            </p>
            <p className="font-sans text-sm font-light text-muted-foreground leading-relaxed">
              Our coordination team will confirm availability shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-8 font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 border-b border-border pb-0.5"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Row 1: Full Name + WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="fullName" className={labelClass}>
                  Full Name <span className="text-accent">*</span>
                </Label>
                <Input
                  id="fullName"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                  required
                />
                {errors.fullName && (
                  <p className="mt-1.5 font-sans text-xs text-destructive">{errors.fullName}</p>
                )}
              </div>
              <div>
                <Label htmlFor="whatsappNumber" className={labelClass}>
                  WhatsApp Number <span className="text-accent">*</span>
                </Label>
                <Input
                  id="whatsappNumber"
                  type="tel"
                  value={form.whatsappNumber}
                  onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                  placeholder="+971 ..."
                  className={inputClass}
                  required
                />
                {errors.whatsappNumber && (
                  <p className="mt-1.5 font-sans text-xs text-destructive">{errors.whatsappNumber}</p>
                )}
              </div>
            </div>

            {/* Row 2: Email + Service */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="email" className={labelClass}>
                  Email Address <span className="text-accent">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass}
                  required
                />
                {errors.email && (
                  <p className="mt-1.5 font-sans text-xs text-destructive">{errors.email}</p>
                )}
              </div>
              <div>
                <Label htmlFor="serviceRequired" className={labelClass}>
                  Service Required <span className="text-accent">*</span>
                </Label>
                <Select
                  value={form.serviceRequired}
                  onValueChange={(val) => handleChange('serviceRequired', val)}
                >
                  <SelectTrigger
                    id="serviceRequired"
                    className={`${inputClass} w-full`}
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border rounded-none">
                    {serviceOptions.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className="font-sans text-sm font-light text-foreground focus:bg-secondary focus:text-foreground"
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceRequired && (
                  <p className="mt-1.5 font-sans text-xs text-destructive">{errors.serviceRequired}</p>
                )}
              </div>
            </div>

            {/* Row 3: Arrival Date + Arrival Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="arrivalDate" className={labelClass}>
                  Arrival Date
                </Label>
                <Input
                  id="arrivalDate"
                  type="date"
                  value={form.arrivalDate}
                  onChange={(e) => handleChange('arrivalDate', e.target.value)}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
              <div>
                <Label htmlFor="arrivalTime" className={labelClass}>
                  Arrival Time
                </Label>
                <Input
                  id="arrivalTime"
                  type="time"
                  value={form.arrivalTime}
                  onChange={(e) => handleChange('arrivalTime', e.target.value)}
                  className={`${inputClass} [color-scheme:dark]`}
                />
              </div>
            </div>

            {/* Row 4: Pickup + Drop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="pickupLocation" className={labelClass}>
                  Pickup Location
                </Label>
                <Input
                  id="pickupLocation"
                  value={form.pickupLocation}
                  onChange={(e) => handleChange('pickupLocation', e.target.value)}
                  placeholder="e.g. Dubai International Airport"
                  className={inputClass}
                />
              </div>
              <div>
                <Label htmlFor="dropLocation" className={labelClass}>
                  Drop Location
                </Label>
                <Input
                  id="dropLocation"
                  value={form.dropLocation}
                  onChange={(e) => handleChange('dropLocation', e.target.value)}
                  placeholder="e.g. Downtown Dubai"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Row 5: Number of Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="numberOfGuests" className={labelClass}>
                  Number of Guests
                </Label>
                <Input
                  id="numberOfGuests"
                  type="number"
                  min="1"
                  max="50"
                  value={form.numberOfGuests}
                  onChange={(e) => handleChange('numberOfGuests', e.target.value)}
                  placeholder="e.g. 2"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <Label htmlFor="additionalNotes" className={labelClass}>
                Additional Notes
              </Label>
              <Textarea
                id="additionalNotes"
                value={form.additionalNotes}
                onChange={(e) => handleChange('additionalNotes', e.target.value)}
                placeholder="Any specific requirements or preferences..."
                rows={4}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 font-sans text-sm font-light focus:ring-1 focus:ring-ring focus:border-ring rounded-none resize-none transition-colors duration-200"
              />
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full sm:w-auto px-10 py-4 font-sans text-xs tracking-[0.3em] uppercase bg-foreground text-background hover:bg-accent hover:text-background disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center gap-3"
              >
                {isPending && <Loader2 size={14} className="animate-spin" />}
                {isPending ? 'Submitting...' : 'Submit Enquiry'}
              </button>
              {submitError && (
                <p className="mt-3 font-sans text-xs text-destructive">
                  {submitError}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

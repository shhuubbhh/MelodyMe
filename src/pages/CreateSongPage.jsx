import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  Check,
  Edit3,
  Heart,
  Mic2,
  Music,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { AppLayout } from '../layouts/AppLayout';
import { FormProgress } from '../components/FormProgress';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import {
  EMOTIONS,
  GENRES,
  LANGUAGES,
  RELATIONSHIPS,
  VOCAL_PREFERENCES,
  WIZARD_OCCASIONS,
} from '../data/occasions';
import { useSongs, useToast } from '../hooks';

const WIZARD_STEPS = [
  { id: 'recipient', title: 'Who Is This Song For?', shortTitle: 'Recipient' },
  { id: 'occasion', title: "What's the Occasion?", shortTitle: 'Occasion' },
  { id: 'story', title: 'Tell Us Your Story', shortTitle: 'Your Story' },
  { id: 'emotions', title: 'Choose the Emotion', shortTitle: 'Emotions' },
  { id: 'music', title: 'Choose Your Music', shortTitle: 'Music Style' },
  { id: 'review', title: 'Review Your Details', shortTitle: 'Review' },
];

export function CreateSongPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { createSong } = useSongs();
  const { showToast } = useToast();

  const initialOccasionParam = searchParams.get('occasion') || '';
  const isPresetOccasion = WIZARD_OCCASIONS.includes(initialOccasionParam);

  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Exact shared API field names + guided story prompts
  const [formData, setFormData] = useState({
    recipientName: '',
    relationship: '',
    occasion: isPresetOccasion ? initialOccasionParam : initialOccasionParam ? 'Other' : '',
    customOccasion: !isPresetOccasion && initialOccasionParam ? initialOccasionParam : '',
    memories: '',
    specialMoments: '',
    thingsLoved: '',
    specialPhrases: '',
    emotions: ['Love'],
    language: 'English',
    genre: 'Acoustic',
    vocalPreference: 'Female',
  });

  useEffect(() => {
    if (initialOccasionParam) {
      if (WIZARD_OCCASIONS.includes(initialOccasionParam)) {
        setFormData((prev) => ({ ...prev, occasion: initialOccasionParam, customOccasion: '' }));
      } else {
        setFormData((prev) => ({
          ...prev,
          occasion: 'Other',
          customOccasion: initialOccasionParam,
        }));
      }
    }
  }, [initialOccasionParam]);

  const resolvedOccasion =
    formData.occasion === 'Other' ? formData.customOccasion.trim() : formData.occasion;

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const toggleEmotion = (emotion) => {
    setFormData((prev) => {
      const exists = prev.emotions.includes(emotion);
      const next = exists
        ? prev.emotions.filter((e) => e !== emotion)
        : [...prev.emotions, emotion];
      return { ...prev, emotions: next };
    });
    setErrors((prev) => ({ ...prev, emotions: '' }));
  };

  const validateStep = (step) => {
    const nextErrors = {};

    if (step === 1) {
      if (!formData.recipientName.trim()) {
        nextErrors.recipientName = "Please enter the recipient's name.";
      }
      if (!formData.relationship) {
        nextErrors.relationship = 'Please select your relationship.';
      }
    }

    if (step === 2) {
      if (!formData.occasion) {
        nextErrors.occasion = 'Please choose an occasion for this song.';
      } else if (formData.occasion === 'Other' && !formData.customOccasion.trim()) {
        nextErrors.customOccasion = 'Please describe your custom occasion.';
      }
    }

    if (step === 3) {
      if (!formData.memories.trim() || formData.memories.trim().length < 15) {
        nextErrors.memories =
          'Please share at least a short memory (15+ characters) so we can personalise the lyrics.';
      }
    }

    if (step === 4) {
      if (formData.emotions.length === 0) {
        nextErrors.emotions = 'Please pick at least one emotion for the song.';
      }
    }

    if (step === 5) {
      if (!formData.language) nextErrors.language = 'Please select a language.';
      if (!formData.genre) nextErrors.genre = 'Please select a music genre.';
      if (!formData.vocalPreference) nextErrors.vocalPreference = 'Please select a vocal preference.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(WIZARD_STEPS.length, prev + 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const compileMemoriesPayload = () => {
    const parts = [formData.memories.trim()];
    if (formData.specialMoments.trim()) {
      parts.push(`Special moments: ${formData.specialMoments.trim()}`);
    }
    if (formData.thingsLoved.trim()) {
      parts.push(`Things loved: ${formData.thingsLoved.trim()}`);
    }
    if (formData.specialPhrases.trim()) {
      parts.push(`Special phrases to include: ${formData.specialPhrases.trim()}`);
    }
    return parts.filter(Boolean).join('\n\n');
  };

  const handleCreateSong = async () => {
    setSubmitting(true);
    try {
      // Exact shared API contract fields
      const payload = {
        recipientName: formData.recipientName.trim(),
        relationship: formData.relationship,
        occasion: resolvedOccasion || 'Special Moment',
        memories: compileMemoriesPayload(),
        emotions: formData.emotions,
        language: formData.language,
        genre: formData.genre,
        vocalPreference: formData.vocalPreference,
      };

      const createdSong = await createSong(payload);
      showToast({
        variant: 'success',
        title: 'Story prepared!',
        message: `Draft lyrics for ${createdSong.recipientName} are ready for your review.`,
      });
      navigate(`/lyrics/${createdSong.id}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout
      title="Create Your Song"
      subtitle="Craft a personalised musical gift step by step"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Progress Indicator */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-xs">
          <FormProgress
            steps={WIZARD_STEPS}
            currentStep={currentStep}
            onStepClick={(step) => {
              if (step < currentStep) setCurrentStep(step);
            }}
          />
        </div>

        {/* Step Content Card */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xl shadow-violet-950/5 space-y-7">
          {/* STEP 1 */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                  <UserRound className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    Who Is This Song For?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Tell us who will be listening to this melody.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  id="recipientName"
                  label="Recipient Name"
                  placeholder="e.g. Ananya, Kabir, Mom"
                  value={formData.recipientName}
                  onChange={(e) => updateField('recipientName', e.target.value)}
                  error={errors.recipientName}
                  required
                />

                <Select
                  id="relationship"
                  label="Relationship"
                  placeholder="Select relationship"
                  options={RELATIONSHIPS}
                  value={formData.relationship}
                  onChange={(e) => updateField('relationship', e.target.value)}
                  error={errors.relationship}
                  required
                />
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                  <CalendarHeart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    What&apos;s the Occasion?
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Choose the celebration or milestone this song marks.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {WIZARD_OCCASIONS.map((item) => {
                  const selected = formData.occasion === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => updateField('occasion', item)}
                      className={`px-4 py-3 rounded-2xl border text-sm font-medium text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-transparent shadow-md shadow-violet-500/20'
                          : 'bg-[#FAFAFC] border-slate-200 text-[#1E1038] hover:border-violet-300 hover:bg-violet-50/50'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      {selected && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {errors.occasion && (
                <p className="text-xs font-medium text-rose-600">{errors.occasion}</p>
              )}

              {formData.occasion === 'Other' && (
                <Input
                  id="customOccasion"
                  label="Custom Occasion"
                  placeholder="e.g. Housewarming, Retirement, New Baby, First Job"
                  value={formData.customOccasion}
                  onChange={(e) => updateField('customOccasion', e.target.value)}
                  error={errors.customOccasion}
                  required
                />
              )}
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    Tell Us Your Story
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Share details that make {formData.recipientName || 'them'} smile. The more
                    personal, the more magical the lyrics.
                  </p>
                </div>
              </div>

              <Input
                id="memories"
                label="Personal Memories"
                multiline
                rows={4}
                placeholder="e.g. Walking along Marine Drive after monsoon rain, our late-night chai stops, or the time we got hopelessly lost on our road trip to Goa..."
                value={formData.memories}
                onChange={(e) => updateField('memories', e.target.value)}
                error={errors.memories}
                required
              />

              <Input
                id="specialMoments"
                label="Special Moments Together (Optional)"
                multiline
                rows={2}
                placeholder="e.g. Our rooftop proposal, moving into our first apartment, celebrating your graduation..."
                value={formData.specialMoments}
                onChange={(e) => updateField('specialMoments', e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="thingsLoved"
                  label="Things You Love About This Person"
                  multiline
                  rows={3}
                  placeholder="e.g. Your infectious laugh, how you always bring extra snacks, your quiet kindness..."
                  value={formData.thingsLoved}
                  onChange={(e) => updateField('thingsLoved', e.target.value)}
                />

                <Input
                  id="specialPhrases"
                  label="Special Words or Phrases to Include"
                  multiline
                  rows={3}
                  placeholder="e.g. 'Forever my teammate', nicknames like 'Sunshine', or an inside joke..."
                  value={formData.specialPhrases}
                  onChange={(e) => updateField('specialPhrases', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    Choose the Emotion
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Select one or more feelings that should shine through the music.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {EMOTIONS.map((emotion) => {
                  const selected = formData.emotions.includes(emotion);
                  return (
                    <button
                      key={emotion}
                      type="button"
                      onClick={() => toggleEmotion(emotion)}
                      className={`px-4 py-2.5 rounded-full border text-sm font-semibold transition-all inline-flex items-center gap-2 cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-transparent shadow-md shadow-violet-500/20'
                          : 'bg-[#FAFAFC] border-slate-200 text-slate-700 hover:border-violet-300 hover:bg-violet-50'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>{emotion}</span>
                    </button>
                  );
                })}
              </div>

              {errors.emotions && (
                <p className="text-xs font-medium text-rose-600">{errors.emotions}</p>
              )}

              {formData.emotions.length > 0 && (
                <div className="rounded-2xl bg-violet-50/70 border border-violet-100 p-4 text-xs text-violet-900">
                  Selected mood:{' '}
                  <strong className="font-semibold">{formData.emotions.join(' • ')}</strong>
                </div>
              )}
            </div>
          )}

          {/* STEP 5 */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    Choose Your Music
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Pick the language, sound, and voice for your personalised track.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Select
                  id="language"
                  label="Language"
                  options={LANGUAGES}
                  value={formData.language}
                  onChange={(e) => updateField('language', e.target.value)}
                  error={errors.language}
                  required
                />

                <Select
                  id="genre"
                  label="Music Genre"
                  options={GENRES}
                  value={formData.genre}
                  onChange={(e) => updateField('genre', e.target.value)}
                  error={errors.genre}
                  required
                />
              </div>

              <div className="space-y-2.5">
                <label className="block text-sm font-medium text-[#1E1038]">
                  Vocal Preference <span className="text-pink-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VOCAL_PREFERENCES.map((vocal) => {
                    const selected = formData.vocalPreference === vocal.value;
                    return (
                      <button
                        key={vocal.value}
                        type="button"
                        onClick={() => updateField('vocalPreference', vocal.value)}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                          selected
                            ? 'bg-violet-50 border-violet-500 ring-2 ring-violet-200/70'
                            : 'bg-[#FAFAFC] border-slate-200 hover:border-violet-300'
                        }`}
                      >
                        <div
                          className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                            selected
                              ? 'bg-gradient-to-br from-violet-600 to-pink-500 text-white'
                              : 'bg-white text-slate-500 border border-slate-200'
                          }`}
                        >
                          <Mic2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#1E1038]">{vocal.label}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{vocal.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.vocalPreference && (
                  <p className="text-xs font-medium text-rose-600">{errors.vocalPreference}</p>
                )}
              </div>
            </div>
          )}

          {/* STEP 6 */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-violet-600 to-pink-500 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1E1038]">
                    Review Your Details
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Everything looks wonderful! Review your choices or edit any step before we
                    prepare your lyrics.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <SummaryRow
                  title="Recipient"
                  onEdit={() => setCurrentStep(1)}
                  items={[
                    { label: 'Recipient Name', value: formData.recipientName },
                    { label: 'Relationship', value: formData.relationship },
                  ]}
                />

                <SummaryRow
                  title="Occasion"
                  onEdit={() => setCurrentStep(2)}
                  items={[{ label: 'Selected Occasion', value: resolvedOccasion }]}
                />

                <SummaryRow
                  title="Your Story"
                  onEdit={() => setCurrentStep(3)}
                  items={[
                    { label: 'Personal Memories', value: formData.memories },
                    ...(formData.specialMoments
                      ? [{ label: 'Special Moments', value: formData.specialMoments }]
                      : []),
                    ...(formData.thingsLoved
                      ? [{ label: 'Things You Love', value: formData.thingsLoved }]
                      : []),
                    ...(formData.specialPhrases
                      ? [{ label: 'Special Phrases', value: formData.specialPhrases }]
                      : []),
                  ]}
                />

                <SummaryRow
                  title="Emotions"
                  onEdit={() => setCurrentStep(4)}
                  items={[{ label: 'Mood Tags', value: formData.emotions.join(', ') }]}
                />

                <SummaryRow
                  title="Music Preferences"
                  onEdit={() => setCurrentStep(5)}
                  items={[
                    { label: 'Language', value: formData.language },
                    { label: 'Genre', value: formData.genre },
                    { label: 'Vocal Preference', value: formData.vocalPreference },
                  ]}
                />
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            {currentStep > 1 ? (
              <Button variant="outline" icon={ArrowLeft} onClick={handleBack}>
                Back
              </Button>
            ) : (
              <span />
            )}

            {currentStep < WIZARD_STEPS.length ? (
              <Button iconRight={ArrowRight} onClick={handleNext}>
                Continue
              </Button>
            ) : (
              <Button
                size="lg"
                icon={Sparkles}
                loading={submitting}
                onClick={handleCreateSong}
              >
                Create My Song
              </Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function SummaryRow({ title, onEdit, items }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-[#FAFAFC] p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-violet-700">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          Edit
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.label} className={items.length === 1 ? 'sm:col-span-2' : ''}>
            <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
            <p className="text-sm font-medium text-[#13112B] mt-0.5 whitespace-pre-line">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

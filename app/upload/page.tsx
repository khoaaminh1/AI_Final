'use client';

import { useState, useRef } from 'react';
import ParallaxPanel from '../components/ui/ParallaxPanel';
import Reveal from '../components/ui/Reveal';
import Image from 'next/image';
import { useAuthStore } from '../store/authStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function UploadPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Redirect if not logged in
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="premium-panel rounded-3xl px-10 py-12 text-center">
          <p className="label-caps mb-4">Protected area</p>
          <h1 className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>Authentication required</h1>
          <p className="body-md mb-6">Sign in to upload imagery and run AI lesion analysis.</p>
          <Link href="/auth/login" className="btn-lux px-7 py-3 text-sm uppercase tracking-[0.08em]">
            Continue to sign in
          </Link>
        </div>
      </div>
    );
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    if (!selectedFile.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setFile(selectedFile);
    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && fileInputRef.current) {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(droppedFile);
      fileInputRef.current.files = dataTransfer.files;
      handleFileSelect({
        target: fileInputRef.current,
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call delay (replace with actual backend call)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // For now, redirect to mock result page
      // In production, this would call your FastAPI backend
      router.push('/result/mock-id-' + Date.now());
    } catch {
      setError('Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview('');
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen px-4 pb-20 pt-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 max-w-3xl">
          <p className="label-caps mb-4">Dermatology imaging intake · diagnostic acquisition</p>
          <h1 className="heading-lg mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Premium lesion upload workspace for explainable AI analysis.
          </h1>
          <p className="body-lg">
            Capture, validate, and route imagery through a controlled medical-tech intake flow with cinematic but disciplined interaction feedback.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal variant="left">
            <ParallaxPanel className="cinematic-frame rounded-[1.6rem] p-6">
              <div
                onDrop={handleDrop}
                onDragEnter={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragActive(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDragActive(false);
                }}
                className={`upload-drop-zone relative flex min-h-[440px] items-center justify-center rounded-2xl border border-dashed px-8 py-10 transition-all duration-300 ${
                  isDragActive
                    ? 'is-active border-[var(--line-strong)] bg-[rgba(31,46,66,.58)] shadow-[0_0_0_1px_rgba(195,215,244,.22),0_22px_55px_rgba(20,31,50,.5)]'
                    : preview
                    ? 'border-[var(--line-strong)] bg-[rgba(18,30,47,.52)]'
                    : 'border-[var(--line-soft)] bg-[rgba(11,16,27,.76)] hover:border-[var(--line-strong)] hover:bg-[rgba(16,24,37,.9)]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {!preview ? (
                  <div className="w-full max-w-md text-center">
                    <p className="label-caps mb-5">Image intake</p>
                    <h2 className="mb-3 text-2xl font-semibold">Drop lesion imagery to initialize scan protocol</h2>
                    <p className="body-md mb-8">Formats: JPG · PNG · WEBP — maximum 10MB per diagnostic case.</p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-lux px-8 py-3 text-sm uppercase tracking-[0.08em]"
                    >
                      Browse local file
                    </button>
                  </div>
                ) : (
                  <div className="w-full space-y-6">
                    <div className="relative h-[320px] overflow-hidden rounded-xl border border-[var(--line-soft)] bg-[#060910]">
                      <Image src={preview} alt="Uploaded lesion preview" fill className="object-cover" unoptimized />
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(175deg,transparent_58%,rgba(8,12,18,.62))]" />
                      <div className="data-chip absolute bottom-3 right-3 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.11em]">
                        Intake validated
                      </div>
                    </div>

                    <div className="premium-card rounded-xl p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm text-[var(--text-0)]">{file?.name}</span>
                        <span className="text-sm text-[var(--text-2)]">{file ? (file.size / 1024 / 1024).toFixed(2) : '0.00'} MB</span>
                      </div>
                      <div className="bar-track h-[6px]">
                        <div className="bar-fill" style={{ width: '100%' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-[rgba(194,165,173,.42)] bg-[rgba(44,30,36,.5)] p-4 text-sm text-[rgba(232,216,223,.95)]">
                  {error}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => fileInputRef.current?.click()} className="btn-ghost px-6 py-3 text-sm uppercase tracking-[0.07em]">
                  {preview ? 'Replace image' : 'Select image'}
                </button>
                {preview && (
                  <button onClick={handleClear} className="rounded-full border border-[rgba(194,165,173,.34)] px-6 py-3 text-sm uppercase tracking-[0.07em] text-[rgba(232,216,223,.95)] transition-all hover:bg-[rgba(194,165,173,.1)]">
                    Clear
                  </button>
                )}
              </div>
            </ParallaxPanel>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={120} variant="right">
              <article className="dashboard-panel rounded-2xl p-7">
                <p className="label-caps mb-4">Scan control rail</p>
                <div className="mb-5 rounded-xl border border-[var(--line-soft)] bg-[linear-gradient(145deg,#141c29,#0b1018)] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.1em] text-[var(--text-2)]">Quality gate</span>
                    <span className="text-xs uppercase tracking-[0.1em] text-[var(--accent-0)]">{preview ? 'Ready' : 'Pending'}</span>
                  </div>
                  <div className="bar-track h-[7px]">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,rgba(141,181,198,.75),rgba(222,231,241,.88))]"
                      style={{ width: preview ? '94%' : '26%', transition: 'width 520ms var(--ease-premium)' }}
                    />
                  </div>
                </div>

                <p className="label-caps mb-4">Capture guidance</p>
                <ul className="space-y-4 text-sm leading-relaxed text-[var(--text-1)]">
                  <li>Keep the lesion area in sharp focus with neutral lighting.</li>
                  <li>Fill approximately 60% of frame with lesion and surrounding skin.</li>
                  <li>Avoid heavy contrast edits, filters, and aggressive zoom compression.</li>
                  <li>Capture multiple viewpoints for better downstream analysis confidence.</li>
                </ul>
              </article>
            </Reveal>

            <Reveal delay={220} variant="right">
              <article className="premium-card rounded-2xl p-7">
                <p className="label-caps mb-4">Clinical notice</p>
                <p className="body-md">
                  SkinAI output is informational and does not replace medical diagnosis. Consult certified dermatology
                  professionals for final clinical decisions.
                </p>
              </article>
            </Reveal>

            <Reveal delay={320} variant="right">
              <button
                onClick={handleAnalyze}
                disabled={loading || !preview}
                className={`w-full rounded-full px-10 py-4 text-sm font-semibold uppercase tracking-[0.1em] transition-all ${
                  loading || !preview
                    ? 'cursor-not-allowed border border-[var(--line-soft)] bg-[rgba(17,23,34,.62)] text-[var(--text-2)]'
                    : 'btn-lux'
                }`}
              >
                {loading ? 'Running model analysis' : 'Run AI analysis'}
              </button>
            </Reveal>

            <Reveal delay={380} variant="right">
              <article className="premium-card rounded-2xl p-6">
                <p className="label-caps mb-3">Data policy snapshot</p>
                <p className="body-md">
                  Uploads are scoped to diagnostic workflows and can be wired to retention controls, consent records,
                  and encrypted object storage in production.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}

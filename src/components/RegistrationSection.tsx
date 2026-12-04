import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, PhoneCall} from 'lucide-react';
import {BRANCHES, COURSE_PROGRAMS, SITE_CONFIG} from '../data/siteConfig';
import {Reveal} from './Reveal';

interface RegistrationSectionProps {
  selectedProgram: string;
  selectedBranch: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  program: string;
  branch: string;
  notes: string;
  kvkkAccepted: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  kvkkAccepted?: string;
}

export function RegistrationSection({
  selectedProgram,
  selectedBranch,
}: RegistrationSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    program: selectedProgram || COURSE_PROGRAMS[0].tabLabel,
    branch: selectedBranch || BRANCHES[0].name,
    notes: '',
    kvkkAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedProgram) {
      setForm((prev) => ({...prev, program: selectedProgram}));
    }
  }, [selectedProgram]);

  useEffect(() => {
    if (selectedBranch) {
      setForm((prev) => ({...prev, branch: selectedBranch}));
    }
  }, [selectedBranch]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Lütfen öğrenci veya veli ad soyadını eksiksiz giriniz.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası giriniz (ör. 05XX XXX XX XX).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Lütfen geçerli bir e-posta adresi giriniz.';
    }
    if (!form.kvkkAccepted) {
      nextErrors.kvkkAccepted = 'Devam etmek için KVKK aydınlatma metnini onaylamanız gerekir.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    if (SITE_CONFIG.formEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('send failed');
      } catch {
        setErrors({fullName: 'Form gönderilemedi. Lütfen telefonla ulaşın.'});
        return;
      }
    } else {
      const body = [
        `Ad Soyad: ${form.fullName}`,
        `Telefon: ${form.phone}`,
        `E-posta: ${form.email}`,
        `Program: ${form.program}`,
        `Şube: ${form.branch}`,
        `Not: ${form.notes}`,
      ].join('\n');
      window.location.href = `${SITE_CONFIG.emailHref}?subject=${encodeURIComponent(
        'Ön kayıt talebi',
      )}&body=${encodeURIComponent(body)}`;
    }
    setSubmittedRecord(form);
  };

  return (
    <section
      id="kayit"
      className="py-16 lg:py-24 bg-slate-900 text-slate-100 border-t border-slate-800"
    >
      <Reveal className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-accent">
              2026–2027 Kayıt Dönemi
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Ücretsiz Seviye Tespit ve Bursluluk Randevusu Oluşturun
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Formu doldurduğunuzda seçtiğiniz şubedeki eğitim danışmanımız en
              geç 1 iş günü içinde sizinle iletişime geçerek deneme ve görüşme
              saatinizi planlar.
            </p>

            <div className="pt-4 border-t border-slate-800 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-accent shrink-0" />
                <span>
                  Kurumsal Danışma Hattı:{' '}
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-semibold text-white hover:underline tabular-nums"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </span>
              </div>
              <p className="text-xs text-slate-400">
                E-posta: {SITE_CONFIG.email} · Hafta içi 09:00 – 19:00
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-xl p-6 lg:p-8 border border-slate-200">
              {submittedRecord ? (
                <div className="py-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        Ön Kayıt Talebiniz Alındı
                      </h3>
                      <p className="text-sm text-slate-600">
                        Sayın {submittedRecord.fullName},{' '}
                        <strong>{submittedRecord.branch}</strong> için{' '}
                        <strong>{submittedRecord.program}</strong> bilgi talebiniz
                        kaydedildi. Eğitim danışmanımız{' '}
                        <span className="tabular-nums font-medium">
                          {submittedRecord.phone}
                        </span>{' '}
                        numarasından size ulaşacaktır.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRecord(null);
                      setForm((prev) => ({
                        ...prev,
                        fullName: '',
                        phone: '',
                        email: '',
                        notes: '',
                        kvkkAccepted: false,
                      }));
                    }}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Yeni Başvuru Oluştur
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Öğrenci / Veli Adı Soyadı *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, fullName: e.target.value}))
                        }
                        placeholder="Örn. Ahmet Yılmaz"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Telefon Numarası *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, phone: e.target.value}))
                        }
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="program"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Hedef Program
                      </label>
                      <select
                        id="program"
                        value={form.program}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, program: e.target.value}))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                      >
                        {COURSE_PROGRAMS.map((p) => (
                          <option key={p.id} value={p.tabLabel}>
                            {p.tabLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="branch"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Tercih Edilen Şube
                      </label>
                      <select
                        id="branch"
                        value={form.branch}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, branch: e.target.value}))
                        }
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                      >
                        {BRANCHES.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.city} — {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      E-posta Adresi (Opsiyonel)
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, email: e.target.value}))
                      }
                      placeholder="ornek@alanadi.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Öğrenci Sınıfı veya Ek Not
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, notes: e.target.value}))
                      }
                      placeholder="Örn. 11. sınıf öğrencisiyim, hafta sonu grubu hakkında bilgi almak istiyorum."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-950 focus:border-slate-950"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.kvkkAccepted}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            kvkkAccepted: e.target.checked,
                          }))
                        }
                        className="mt-0.5 rounded border-slate-300 text-hot focus:ring-slate-950"
                      />
                      <span>
                        6698 sayılı KVKK kapsamında iletişim bilgilerimin eğitim
                        danışmanlığı amacıyla işlenmesini kabul ediyorum.
                      </span>
                    </label>
                    {errors.kvkkAccepted && (
                      <p className="text-xs text-red-600">{errors.kvkkAccepted}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3.5 text-sm font-semibold text-slate-950 bg-accent hover:bg-accent-dark rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                  >
                    Ön Kayıt ve Bilgi Talebi Gönder
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

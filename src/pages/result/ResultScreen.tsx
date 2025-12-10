// src/pages/Result.tsx
import { useLocation, Link } from "react-router-dom";
import { forwardChainingEngine } from "../../lib/forwardChaining";

export default function ResultScreen() {
  const location = useLocation();
  const userPrefs = location.state?.userPrefs as
    | Record<string, number>
    | undefined;

  if (!userPrefs) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-50 via-white to-rose-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Data tidak ditemukan
          </h2>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg hover:bg-indigo-700 transition"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // === Jalankan mesin Forward Chaining ===
  const { workingMemory, traces } = forwardChainingEngine(userPrefs);

  const rankedJobs = Object.entries(workingMemory.jobs)
    .map(([job, cf]) => ({ job, cf }))
    .sort((a, b) => b.cf - a.cf);

  return (
    <div className="min-h-screen relative overflow-hidden bg-linear-to-br from-indigo-50 via-white to-rose-50">
      <div className="pointer-events-none absolute inset-0 mask-[radial-gradient(60%_60%_at_50%_30%,#000_40%,transparent_100%)]">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 size-[700px] rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 size-[600px] rounded-full bg-rose-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl p-6 md:p-10">
        <div className="rounded-3xl border border-slate-100 bg-white/80 shadow-2xl backdrop-blur-xl overflow-hidden">
          <div className="px-8 py-8 md:px-12 md:py-10">
            {/* HEADER */}
            <div className="flex items-center justify-between mb-8">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-slate-600 bg-white shadow-sm">
                <span className="inline-block size-1.5 rounded-full bg-green-500" />
                Hasil Forward Chaining
              </div>
              <Link
                to="/"
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Kembali
              </Link>
            </div>

            {/* TITLE */}
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Rekomendasi Karir Anda
            </h1>
            <p className="text-slate-600 mb-8">
              Sistem menentukan rekomendasi melalui 3 level inferensi: Course →
              Skill → Competency → Job.
            </p>

            {/* JOB RESULTS */}
            <div className="space-y-4 mb-10">
              {rankedJobs.map((item, index) => {
                const pct = Math.round(item.cf * 100);
                const isTop = index === 0;

                return (
                  <div
                    key={item.job}
                    className={`rounded-2xl p-6 border transition-all ${
                      isTop
                        ? "bg-indigo-50 border-indigo-200 shadow-lg"
                        : "bg-white border-slate-200 shadow"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                        {isTop && (
                          <span className="size-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                            #1
                          </span>
                        )}
                        {item.job}
                      </h3>
                      <div className="text-right">
                        <div className="text-2xl font-extrabold text-indigo-600">
                          {pct}%
                        </div>
                        <div className="text-xs text-slate-500">
                          CF: {item.cf.toFixed(4)}
                        </div>
                      </div>
                    </div>

                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden mb-4">
                      <div
                        className="h-full bg-linear-to-r from-indigo-500 to-violet-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SKILLS */}
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Skill yang Terbentuk
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {Object.entries(workingMemory.skills).map(([skill, cf]) => (
                <div
                  key={skill}
                  className="border rounded-xl p-4 bg-white shadow"
                >
                  <div className="flex justify-between">
                    <span className="font-semibold">{skill}</span>
                    <span className="text-slate-600">
                      {(cf * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* COMPETENCIES */}
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Competency yang Terbentuk
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {Object.entries(workingMemory.competencies).map(([comp, cf]) => (
                <div
                  key={comp}
                  className="border rounded-xl p-4 bg-white shadow"
                >
                  <div className="flex justify-between">
                    <span className="font-semibold">{comp}</span>
                    <span className="text-slate-600">
                      {(cf * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* TRACE (OPTIONAL TAPI SANGAT BAGUS UNTUK SKRIPSI) */}
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Trace Forward Chaining
            </h2>
            <div className="space-y-6">
              {traces.map((trace) => (
                <div
                  key={trace.iteration}
                  className="border rounded-xl p-4 bg-white shadow"
                >
                  <h3 className="font-semibold text-slate-900 mb-2">
                    Iterasi {trace.iteration}: {trace.phase}
                  </h3>

                  {trace.derivedFacts.length === 0 ? (
                    <p className="text-slate-500 text-sm">
                      Tidak ada fakta yang terbentuk.
                    </p>
                  ) : (
                    trace.derivedFacts.map((factObj) => (
                      <div key={factObj.fact} className="mb-3">
                        <div className="font-medium text-slate-800">
                          {factObj.fact} — CF: {factObj.cf}
                        </div>

                        <ul className="ml-4 mt-1 text-sm text-slate-600 list-disc">
                          {factObj.contributors.map((c) => (
                            <li key={c.source}>
                              {c.source} (CF user {c.cfSource} × CF expert{" "}
                              {c.cfExpert} = Evidence {c.evidence.toFixed(4)})
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>

            {/* ACTION */}
            <div className="mt-12 text-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2 mt-4 rounded-2xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-indigo-700 transition"
              >
                Kembali ke Beranda
              </Link>
            </div>
          </div>
          <div className="h-2 rounded-b-3xl bg-linear-to-r from-indigo-500 via-violet-500 to-rose-500" />
        </div>
      </div>
    </div>
  );
}

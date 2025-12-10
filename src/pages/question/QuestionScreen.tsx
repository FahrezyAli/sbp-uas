// src/pages/Question.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCourses, SCALE_TO_CF } from "../../lib/forwardChaining";

export default function QuestionScreen() {
  const navigate = useNavigate();

  const [allCourses, setAllCourses] = useState<string[]>([]);
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  const [value, setValue] = useState<number | null>(null);
  const [userPrefs, setUserPrefs] = useState<Record<string, number>>({});

  // === Load all courses from FC engine ===
  useEffect(() => {
    const courses = getAllCourses();
    setAllCourses(courses);
  }, []);

  const handleNext = () => {
    if (value === null) return;

    const course = allCourses[currentCourseIndex];
    const cfUser = SCALE_TO_CF[value.toString()];

    // Simpan jawaban user
    const newPrefs = { ...userPrefs, [course]: cfUser };
    setUserPrefs(newPrefs);

    // Ke pertanyaan berikut
    if (currentCourseIndex + 1 < allCourses.length) {
      setCurrentCourseIndex(currentCourseIndex + 1);
      setValue(null);
    } else {
      // Semua course telah ditanya → lanjut ke hasil
      navigate("/result", { state: { userPrefs: newPrefs } });
    }
  };

  if (allCourses.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Memuat pertanyaan...
      </div>
    );
  }

  const currentCourse = allCourses[currentCourseIndex];
  const questionNumber = currentCourseIndex + 1;

  const choices = [
    { v: 1, label: "Sangat tidak suka" },
    { v: 2, label: "Tidak suka" },
    { v: 3, label: "Biasa saja" },
    { v: 4, label: "Suka" },
    { v: 5, label: "Sangat suka" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-rose-50">
      <div className="relative mx-auto max-w-4xl p-6 md:p-10">
        <div className="rounded-3xl border border-slate-100/80 bg-white/80 shadow-2xl backdrop-blur-xl overflow-hidden">
          <div className="px-8 py-8 md:px-12 md:py-10">
            {/* top bar */}
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold text-slate-600">
                <span className="inline-block size-1.5 rounded-full bg-indigo-500" />
                Kuesioner
              </div>

              <div className="text-sm font-medium text-slate-600">
                Pertanyaan {questionNumber} dari {allCourses.length}
              </div>
            </div>

            {/* course title */}
            <h2 className="mt-6 text-2xl md:text-3xl font-extrabold text-slate-900">
              {currentCourse}
            </h2>
            <p className="mt-2 text-slate-600">
              Seberapa suka Anda dengan mata kuliah ini?
            </p>

            {/* choices */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-5 gap-3">
              {choices.map((c) => {
                const active = value === c.v;
                return (
                  <button
                    key={c.v}
                    onClick={() => setValue(c.v)}
                    className={[
                      "rounded-2xl border px-4 py-4 text-center transition-all",
                      active
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-lg"
                        : "bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:shadow",
                    ].join(" ")}
                  >
                    <div className="text-3xl font-extrabold">{c.v}</div>
                    <div className="mt-1 text-sm">{c.label}</div>
                  </button>
                );
              })}
            </div>

            {/* next button */}
            <div className="mt-8 flex justify-end">
              <button
                onClick={handleNext}
                disabled={value === null}
                className={[
                  "px-5 py-3 rounded-2xl font-semibold transition-all",
                  value === null
                    ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg",
                ].join(" ")}
              >
                Lanjut
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

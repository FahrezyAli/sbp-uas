// ============================================================================
// lib/forwardChaining.ts
// Forward Chaining Engine + Knowledge Base + Utilities
// ============================================================================

// Skala Likert 1-5 ke CF
export const SCALE_TO_CF: Record<string, number> = {
  "1": 0.0,
  "2": 0.25,
  "3": 0.5,
  "4": 0.75,
  "5": 1.0,
};

// ============================================================================
// LEVEL 1: Course -> Skill Rules (semua 28 matkul tercakup)
// ============================================================================

export const COURSE_TO_SKILL_RULES: Record<string, Record<string, number>> = {
  // Core Programming Foundations
  "Programming Skill": {
    "Algorithms and Programming": 0.95,
    "Object Oriented Programming": 0.9,
    "Software Development": 0.85,
    "Mobile Programming": 0.75,
    "Machine Learning": 0.6,
    "Data Mining": 0.55,
  },

  // Software Quality & Testing
  "Software Quality Skill": {
    "Software Testing": 0.95,
    "Software Development": 0.7,
  },

  // Web Engineering
  "Web Development Skill": {
    "Web Programming": 0.95,
    "Software Development": 0.75,
    "Information Retrieval": 0.7,
    "Algorithms and Programming": 0.55,
  },

  // Mobile Engineering
  "Mobile Development Skill": {
    "Mobile Programming": 0.95,
    "Object Oriented Programming": 0.8,
    "Software Development": 0.75,
  },

  // Database, Data Warehousing, Querying
  "Database Skill": {
    Database: 0.95,
    "Data Mining": 0.7,
    "Enterprise Application Development": 0.7,
    "Information Retrieval": 0.6,
  },

  // Data Analytics / BI
  "Data Analysis Skill": {
    "Business Data Analytics": 0.95,
    "Data Visualization and Analysis": 0.9,
    "Descriptive Statistics": 0.85,
    "Inferential Statistics": 0.85,
    "Quantitative Methods of Business": 0.8,
  },

  // Machine Learning / AI
  "Machine Learning Skill": {
    "Machine Learning": 0.95,
    "Data Mining": 0.85,
    "Algorithms and Programming": 0.7,
    "Discrete Mathematics": 0.55,
    "Inferential Statistics": 0.6,
  },

  // Statistical Foundations
  "Statistical Skill": {
    "Descriptive Statistics": 0.9,
    "Inferential Statistics": 0.9,
    "Quantitative Methods of Business": 0.8,
    "Discrete Mathematics": 0.6,
  },

  // Networking + IT Security
  "Network & Security Skill": {
    "Information System Security": 0.95,
    "Computer Network": 0.9,
    "Operating System": 0.75,
    "Information Technology Risk Management": 0.8,
  },

  // Infrastructure & IT Ops
  "System Administration Skill": {
    "Operating System": 0.9,
    "Computer Network": 0.85,
    "Information Technology Service Management": 0.75,
    "Enterprise System": 0.6,
  },

  // Business Analysis & System Design
  "Business Analysis Skill": {
    "Analysis and Design of Information System": 0.95,
    "Business Function and Process": 0.9,
    "Enterprise System": 0.85,
    "Information Technology Governance": 0.55,
  },

  // Project & IT Leadership
  "Project Management Skill": {
    "Information Technology Project Management": 0.95,
    "Leadership and Organizational Management": 0.9,
    "Information Technology Governance": 0.75,
    "Business Function and Process": 0.6,
  },

  // Mathematical Reasoning
  "Mathematical Skill": {
    "Discrete Mathematics": 0.9,
    "Quantitative Methods of Business": 0.75,
    "Inferential Statistics": 0.6,
  },
};

// ============================================================================
// LEVEL 2: Skill -> Competency Rules
// ============================================================================

export const SKILL_TO_COMPETENCY_RULES: Record<
  string,
  Record<string, number>
> = {
  "Software Development Competency": {
    "Programming Skill": 0.95,
    "Database Skill": 0.8,
    "Software Quality Skill": 0.75,
  },
  "Web Development Competency": {
    "Web Development Skill": 0.95,
    "Programming Skill": 0.8,
    "Database Skill": 0.7,
  },
  "Mobile Development Competency": {
    "Mobile Development Skill": 0.95,
    "Programming Skill": 0.85,
  },
  "Data Science Competency": {
    "Data Analysis Skill": 0.9,
    "Machine Learning Skill": 0.9,
    "Statistical Skill": 0.85,
    "Programming Skill": 0.75,
    "Mathematical Skill": 0.7,
  },
  "Data Analytics Competency": {
    "Data Analysis Skill": 0.95,
    "Statistical Skill": 0.85,
    "Database Skill": 0.75,
  },
  "Cybersecurity Competency": {
    "Network & Security Skill": 0.95,
    "System Administration Skill": 0.7,
  },
  "Infrastructure Management Competency": {
    "System Administration Skill": 0.95,
    "Network & Security Skill": 0.8,
  },
  "Database Management Competency": {
    "Database Skill": 0.95,
    "Programming Skill": 0.7,
    "System Administration Skill": 0.65,
  },
  "Business & IT Integration Competency": {
    "Business Analysis Skill": 0.95,
    "Data Analysis Skill": 0.7,
  },
  "IT Leadership Competency": {
    "Project Management Skill": 0.95,
    "Business Analysis Skill": 0.7,
  },
};

// ============================================================================
// LEVEL 3: Competency -> Job Rules
// ============================================================================

export const COMPETENCY_TO_JOB_RULES: Record<string, Record<string, number>> = {
  "Software Engineer": {
    "Software Development Competency": 0.95,
    "Database Management Competency": 0.7,
  },
  "Web Developer": {
    "Web Development Competency": 0.95,
    "Software Development Competency": 0.75,
  },
  "Mobile Developer": {
    "Mobile Development Competency": 0.95,
    "Software Development Competency": 0.8,
  },
  "Data Analyst": {
    "Data Analytics Competency": 0.95,
    "Business & IT Integration Competency": 0.7,
  },
  "Data Scientist": {
    "Data Science Competency": 0.95,
    "Data Analytics Competency": 0.8,
  },
  "Cybersecurity Analyst": {
    "Cybersecurity Competency": 0.95,
    "Infrastructure Management Competency": 0.7,
  },
  "System/Network Administrator": {
    "Infrastructure Management Competency": 0.95,
    "Cybersecurity Competency": 0.7,
  },
  "Database Engineer": {
    "Database Management Competency": 0.95,
    "Software Development Competency": 0.75,
  },
  "Business Analyst (IT)": {
    "Business & IT Integration Competency": 0.95,
    "Data Analytics Competency": 0.75,
  },
  "IT Project Manager": {
    "IT Leadership Competency": 0.95,
    "Business & IT Integration Competency": 0.8,
    "Software Development Competency": 0.65,
  },
};

// ============================================================================
// CF utilities
// ============================================================================

// Kombinasi evidence positif
export function cfCombinePos(cfOld: number, cfNew: number): number {
  if (cfOld <= 0) return cfNew;
  return cfOld + cfNew * (1 - cfOld);
}

// ============================================================================
// Working memory dan trace tipe
// ============================================================================

export type WorkingMemory = {
  courses: Record<string, number>;
  skills: Record<string, number>;
  competencies: Record<string, number>;
  jobs: Record<string, number>;
};

export type InferenceContributor = {
  source: string;
  cfSource: number;
  cfExpert: number;
  evidence: number;
};

export type InferenceTrace = {
  iteration: number;
  phase: string;
  derivedFacts: Array<{
    fact: string;
    cf: number;
    contributors: InferenceContributor[];
  }>;
};

// ============================================================================
// Forward Chaining Engine (3 tahap eksplisit)
// ============================================================================

export function forwardChainingEngine(
  userCoursePrefs: Record<string, number>
): {
  workingMemory: WorkingMemory;
  iterations: number;
  traces: InferenceTrace[];
} {
  const traces: InferenceTrace[] = [];
  let iterations = 0;

  const wm: WorkingMemory = {
    courses: { ...userCoursePrefs },
    skills: {},
    competencies: {},
    jobs: {},
  };

  // Iterasi 1: Course -> Skill
  iterations++;
  const skillTrace: InferenceTrace = {
    iteration: iterations,
    phase: "Course -> Skill",
    derivedFacts: [],
  };

  for (const [skill, courseMapping] of Object.entries(COURSE_TO_SKILL_RULES)) {
    let cfSkill = 0.0;
    const contributors: InferenceContributor[] = [];

    for (const [course, cfExpert] of Object.entries(courseMapping)) {
      const cfUser = wm.courses[course] ?? 0.0;
      if (cfUser > 0) {
        const evidence = cfUser * cfExpert;
        cfSkill = cfCombinePos(cfSkill, evidence);
        contributors.push({
          source: course,
          cfSource: cfUser,
          cfExpert,
          evidence,
        });
      }
    }

    if (cfSkill > 0) {
      wm.skills[skill] = Math.round(cfSkill * 10000) / 10000;
      skillTrace.derivedFacts.push({
        fact: skill,
        cf: wm.skills[skill],
        contributors,
      });
    }
  }

  traces.push(skillTrace);

  // Iterasi 2: Skill -> Competency
  iterations++;
  const competencyTrace: InferenceTrace = {
    iteration: iterations,
    phase: "Skill -> Competency",
    derivedFacts: [],
  };

  for (const [competency, skillMapping] of Object.entries(
    SKILL_TO_COMPETENCY_RULES
  )) {
    let cfComp = 0.0;
    const contributors: InferenceContributor[] = [];

    for (const [skill, cfExpert] of Object.entries(skillMapping)) {
      const cfSkill = wm.skills[skill] ?? 0.0;
      if (cfSkill > 0) {
        const evidence = cfSkill * cfExpert;
        cfComp = cfCombinePos(cfComp, evidence);
        contributors.push({
          source: skill,
          cfSource: cfSkill,
          cfExpert,
          evidence,
        });
      }
    }

    if (cfComp > 0) {
      wm.competencies[competency] = Math.round(cfComp * 10000) / 10000;
      competencyTrace.derivedFacts.push({
        fact: competency,
        cf: wm.competencies[competency],
        contributors,
      });
    }
  }

  traces.push(competencyTrace);

  // Iterasi 3: Competency -> Job
  iterations++;
  const jobTrace: InferenceTrace = {
    iteration: iterations,
    phase: "Competency -> Job",
    derivedFacts: [],
  };

  for (const [job, compMapping] of Object.entries(COMPETENCY_TO_JOB_RULES)) {
    let cfJob = 0.0;
    const contributors: InferenceContributor[] = [];

    for (const [competency, cfExpert] of Object.entries(compMapping)) {
      const cfComp = wm.competencies[competency] ?? 0.0;
      if (cfComp > 0) {
        const evidence = cfComp * cfExpert;
        cfJob = cfCombinePos(cfJob, evidence);
        contributors.push({
          source: competency,
          cfSource: cfComp,
          cfExpert,
          evidence,
        });
      }
    }

    if (cfJob > 0) {
      wm.jobs[job] = Math.round(cfJob * 10000) / 10000;
      jobTrace.derivedFacts.push({
        fact: job,
        cf: wm.jobs[job],
        contributors,
      });
    }
  }

  traces.push(jobTrace);

  return { workingMemory: wm, iterations, traces };
}

// ============================================================================
// Utilities
// ============================================================================

// Ambil semua course unik dari knowledge base
export function getAllCourses(): string[] {
  const courses = new Set<string>();
  for (const mapping of Object.values(COURSE_TO_SKILL_RULES)) {
    for (const course of Object.keys(mapping)) {
      courses.add(course);
    }
  }
  return Array.from(courses).sort();
}


// Hasil akhir untuk UI ResultScreen
export function getRankedResults(userPrefs: Record<string, number>) {
  const { workingMemory, iterations, traces } =
    forwardChainingEngine(userPrefs);

  const rankedJobs = Object.entries(workingMemory.jobs)
    .map(([job, cf]) => ({ job, cf }))
    .sort((a, b) => b.cf - a.cf);

  return {
    jobs: rankedJobs,
    skills: workingMemory.skills,
    competencies: workingMemory.competencies,
    traces,
    iterations,
  };
}

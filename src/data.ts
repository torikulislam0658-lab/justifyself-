import { Subject, Question } from './types';

export const SUBJECTS_DATA: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    icon: 'Zap',
    color: 'emerald',
    description: 'Mechanics, Electromagnetism, Waves, and Modern Physics with detailed proofs.',
    commonFormulas: [
      { name: "Newton's Second Law", formula: "F = m · a", description: "Force equals mass times acceleration." },
      { name: "Coulomb's Law", formula: "F = k · (q₁ · q₂) / r²", description: "Electrostatic force between two point charges." },
      { name: "Ohm's Law", formula: "V = I · R", description: "Potential difference across a conductor is proportional to current passing through." },
      { name: "Kinetic Energy", formula: "KE = ½ · m · v²", description: "Energy possessed by an object due to its motion." }
    ],
    chapters: [
      {
        id: 'phy-ch1',
        title: "Newton's Laws & Mechanics",
        summary: "Fundamental principles of classical dynamics, vector forces, friction mechanisms, and equilibrium equations.",
        readingTime: 12,
        content: [
          {
            sectionTitle: "1. The Concept of Inertia (First Law)",
            paragraphs: [
              "An object at rest stays at rest, and an object in motion continues with constant velocity along a straight line unless acted on by an external net force. This tendency of objects to resist changes in their state of motion is termed inertia.",
              "Mathematically, this describes the equilibrium conditions of static systems, where the vector sum of all external forces is zero: ΣF = 0."
            ]
          },
          {
            sectionTitle: "2. Mass, Acceleration, and Net Force (Second Law)",
            paragraphs: [
              "When an external unbalanced force acts on an object, it produces an acceleration directly proportional to the magnitude of the net force and inversely proportional to the object's mass.",
              "Acceleration occurs in the direction of the net applied force. In vector form, this is written as ΣF = m · a.",
              "For systems with varying mass, Newton's second law is more accurately expressed as the rate of change of momentum: F = dp / dt."
            ],
            formulas: ["F_net = m * a", "Momentum (p) = m * v", "Impulse (J) = F * Δt = Δp"]
          },
          {
            sectionTitle: "3. Action and Reaction (Third Law)",
            paragraphs: [
              "For every action force, there is an equal and opposite reaction force. Interactions always occur between pairs of objects; a single isolated force cannot exist in nature.",
              "If object A exerts a force F_AB on object B, then object B simultaneously exerts force F_BA on object A such that F_AB = -F_BA. These forces do not cancel out because they act on different bodies."
            ],
            diagramMarkup: "PHY_NEWTON_ACTION_REACTION"
          }
        ]
      },
      {
        id: 'phy-ch2',
        title: 'Electrostatics & Ohm’s Law',
        summary: 'Electric fields, potentials, capacitance configurations, current flow, and DC circuit analysis techniques.',
        readingTime: 10,
        content: [
          {
            sectionTitle: '1. Electric Charges and Coulomb’s Force',
            paragraphs: [
              "Charges of the same sign repel each other, while charges of opposite signs attract. The electrostatic force of attraction or repulsion between two point charges is governed by Coulomb's law.",
              "The force is directly proportional to the product of charges and inversely proportional to the square of the distance between them. The proportionality constant k in a vacuum is approximately 8.99 × 10⁹ N·m²/C²."
            ],
            formulas: ["F = k * (|q1 * q2|) / r^2", "Electric Field (E) = F / q = k * Q / r^2"]
          },
          {
            sectionTitle: '2. Ohm’s Law and Electrical Resistance',
            paragraphs: [
              "The electric current passing through a conductor between two points is directly proportional to the voltage across the two points, provided physical factors like temperature remain constant.",
              "Resistance represents the opposition a material offers to the flow of charge. Metals operate under high conductance, while materials like quartz are standard insulators."
            ],
            formulas: ["V = I * R", "Power (P) = V * I = I^2 * R = V^2 / R"]
          }
        ]
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'FlaskConical',
    color: 'amber',
    description: 'Atomic structures, molecular bonding, thermodynamics, and stoichiometry ratios.',
    commonFormulas: [
      { name: "Ideal Gas Law", formula: "P · V = n · R · T", description: "State equation for a hypothetical ideal gas." },
      { name: "pH Value formula", formula: "pH = -log[H⁺]", description: "Quantitative measure of the acidity or basicity of aqueous solutions." },
      { name: "Molarity Equation", formula: "M = n_solute / V_solution", description: "Concentration expressed in moles of solute per liter of solution." }
    ],
    chapters: [
      {
        id: 'chem-ch1',
        title: 'Atomic Structure & Orbitals',
        summary: 'Investigation of electron probability clouds, shell configurations, periodic table periodicities, and chemical bonds.',
        readingTime: 15,
        content: [
          {
            sectionTitle: '1. Quantum Numbers and Orbitals',
            paragraphs: [
              "The arrangement of electrons in an atom is defined by wave functions from Schrodinger's equation, leading to four quantum numbers: Principal (n), Angular Momentum (l), Magnetic (ml), and Spin (ms).",
              "Instead of planetary orbits, electrons reside in probability clouds called orbitals with shapes designated as s, p, d, and f."
            ],
            formulas: [
              "Principal (n): Shell energy level (1, 2, 3...)",
              "Angular (l): Subshell shape (0 to n-1)",
              "Magnetic (ml): Orientation (-l to +l)"
            ]
          },
          {
            sectionTitle: '2. Periodic Trends and Atomic Radius',
            paragraphs: [
              "Elements exhibit striking trends across periods and down groups of the periodic table. Atomic radii typically decrease from left to right as the nuclear charge increases and pulls the electron shells closer.",
              "Conversely, ionization energy and electronegativity increase from left to right, reaching a maximum near the noble gases."
            ]
          }
        ]
      },
      {
        id: 'chem-ch2',
        title: 'Chemical Kinetics & Equilibrium',
        summary: 'Evaluation of chemical reaction progression, rate expressions, activation energy, and shifts under Le Chatelier principles.',
        readingTime: 14,
        content: [
          {
            sectionTitle: '1. Rates of Chemical Reactions',
            paragraphs: [
              "Chemical kinetics involves measuring the speeds of molecular transformations and identifying factors that alter them (temperature, concentration, presence of catalysts).",
              "The dependency of reaction speed on concentration is mathematically formulated inside experimental rate laws."
            ],
            formulas: ["Rate = k * [A]^x * [B]^y", "Arrhenius Equation: k = A * e^(-Ea / R * T)"]
          },
          {
            sectionTitle: '2. Dynamic Equilibrium and Le Chatelier’s Principle',
            paragraphs: [
              "Many chemical steps are reversible, meaning reactants produce products and products revert to form reactants concurrently.",
              "Dynamic chemical equilibrium is reached when the forward and reverse rates are exactly equal, stabilizing the macroscopic concentrations.",
              "Le Chatelier's Principle states that if an external stress (change in pressure, temperature, or concentration) is applied to a system at equilibrium, the system will adjust to counteract the stress and restabilize a new equilibrium."
            ],
            formulas: ["K_eq = ([C]^c * [D]^d) / ([A]^a * [B]^b)"]
          }
        ]
      }
    ]
  },
  {
    id: 'math',
    name: 'Mathematics',
    icon: 'Binary',
    color: 'sky',
    description: 'Dynamic calculus foundations, linear algebra constructs, geometry, and real-number proofs.',
    commonFormulas: [
      { name: "Quadratic Formula", formula: "x = (-b ± √(b² - 4ac)) / 2a", description: "Roots of a standard quadratic equation ax² + bx + c = 0." },
      { name: "Fundamental Theorem of Calculus", formula: "∫[a,b] f(x)dx = F(b) - F(a)", description: "Relates differentiation with definite integration." },
      { name: "Euler's Identity", formula: "e^(i·π) + 1 = 0", description: "Links math constants: e, i, pi, 1, and 0." }
    ],
    chapters: [
      {
        id: 'math-ch1',
        title: 'Calculus - Limits & Derivatives',
        summary: 'Core differentiation definitions, limits of complex functions, tangent slopes, and real-world optimization rates.',
        readingTime: 18,
        content: [
          {
            sectionTitle: '1. Limits and Continuity',
            paragraphs: [
              "Calculus is built upon the mathematical concept of a limit. We analyze the value that a function approaches as the input approaches some precise infinite or finite value.",
              "A function f(x) is continuous at a point c if the limit as x approaches c matches the evaluation f(c)."
            ],
            formulas: ["Limit (x -> c) of f(x) = L", "Continuous if: lim(x->c) f(x) = f(c)"]
          },
          {
            sectionTitle: '2. The Derivative and Rates of Change',
            paragraphs: [
              "The derivative measures the instantaneous rate at which a quantity changes. Geometrically, this translates to the slope of the tangent line to the function's curve at any given coordinate point.",
              "The limit definition of the derivative is the basic foundation for algebraic rules like the Power, Product, Quotient, and Chain rules."
            ],
            formulas: ["f'(x) = lim(h -> 0) [f(x+h) - f(x)] / h", "Power Rule: d/dx(x^n) = n * x^(n-1)", "Chain Rule: d/dx(f(g(x))) = f'(g(x)) * g'(x)"]
          }
        ]
      },
      {
        id: 'math-ch2',
        title: 'Linear Algebra: Systems & Matrices',
        summary: 'Determinants, matrix dimensions, solving linear equations, eigenvalues, and dimensional transformations.',
        readingTime: 15,
        content: [
          {
            sectionTitle: '1. Matrices and Linear Systems',
            paragraphs: [
              "A matrix is a highly efficient rectangular grid of numbers. We can represent systems of multiple linear equations using compact matrix syntax Ax = b.",
              "We perform row reduction operations (Gaussian elimination) to bring augmented systems into row-echelon formats to extract unique, infinite, or nonexistent solution states."
            ]
          },
          {
            sectionTitle: '2. Determinants and Inverses',
            paragraphs: [
              "The determinant of a square matrix is a single scalar that contains immense geometric data. If the determinant of a matrix A is non-zero, the matrix is invertible, and a unique inverse matrix exists.",
              "Geometrically, the determinant scales area or volume transformations under the matrix mapping."
            ],
            formulas: ["det(A) for 2x2 = a*d - b*c", "A * A^-1 = I (Identity Matrix)"]
          }
        ]
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: 'Dna',
    color: 'rose',
    description: 'Cellular anatomy, molecular genetics, respiration mechanisms, and organic life adaptation processes.',
    commonFormulas: [
      { name: "Photosynthesis Equilibrium", formula: "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂", description: "Converts light energy into chemical energy." },
      { name: "Cellular Respiration", formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~36 ATP", description: "Breakdown of glucose to yield metabolic chemical energy." }
    ],
    chapters: [
      {
        id: 'bio-ch1',
        title: 'Cellular Biology & Organelles',
        summary: 'Structure of prokaryotic vs eukaryotic cells, organelle structures, active transportation, and membrane processes.',
        readingTime: 11,
        content: [
          {
            sectionTitle: '1. Eukaryotic Cell Architecture',
            paragraphs: [
              "Eukaryotic cells are highly structured chambers defined by membrane-bound compartments called organelles.",
              "The nucleus contains the genetic blueprint (DNA), the mitochondria serve as the cellular powerhouses generating ATP through oxidation, and the ribosomes construct vital protein chains.",
              "Plant cells uniquely contain rigid cellulose walls, large central vacuoles, and chloroplasts for synthesizing glucose from light."
            ]
          },
          {
            sectionTitle: '2. Membrane Transport Dynamics',
            paragraphs: [
              "The plasma membrane is semi-permeable, consisting of a fluid phospholipid bilayer with embedded receptor and transport proteins.",
              "Passive transport (diffusion, osmosis) moves solutes down their concentration gradient without consuming cellular energy.",
              "Active transport pumps ions against their concentration gradient, requiring active ATP hydrolysis."
            ]
          }
        ]
      },
      {
        id: 'bio-ch2',
        title: 'Genetics, Transcription & DNA',
        summary: 'Structure of the double helix, mitosis division, meiosis gametes, translation, and recessive genetic traits.',
        readingTime: 13,
        content: [
          {
            sectionTitle: '1. DNA Structure and Replication',
            paragraphs: [
              "Deoxyribonucleic acid (DNA) is formed by two antiparallel strands coiled into a majestic double helix.",
              "The backbone of each strand consists of alternating sugar and phosphate groups, with nitrogenous bases (Adenine, Thymine, Cytosine, Guanine) forming hydrogen bonds in matching complementary pairs (A-T and C-G).",
              "Replication is semi-conservative; each daughter helix retains one original strand and one synthesized new partner."
            ]
          },
          {
            sectionTitle: '2. Mendelian Inheritance Principles',
            paragraphs: [
              "Gregor Mendel discovered that physical traits are inherited as discrete units (alleles) that segregate independently during gamete formation (meiosis).",
              "Organisms carry dominant and recessive alleles. The outward physical expression (phenotype) is determined by the underlying genotypic combination of homozygous or heterozygous alleles."
            ],
            diagramMarkup: "BIO_PUNNETT_SQUARE"
          }
        ]
      }
    ]
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    icon: 'Sprout',
    color: 'teal',
    description: 'Agronomy principles, crop development, soil nutrients, pest ecosystems, and farm economic planning.',
    commonFormulas: [
      { name: "NPK Ratio", formula: "N % - P₂O₅ % - K₂O %", description: "Standard label stating Nitrogen, Phosphorus, and Potassium weight content percentages in fertilizers." },
      { name: "Crop Water Requirement", formula: "ETc = Kc × ETo", description: "Relates reference crop evapotranspiration with actual crop water consumption coefficients." }
    ],
    chapters: [
      {
        id: 'ag-ch1',
        title: 'Soil Science & Essential Nutrients',
        summary: 'Mineral composition of soil classes, texture dynamics, soil profiles, and primary, secondary NPK nutrients.',
        readingTime: 12,
        content: [
          {
            sectionTitle: '1. The Physical Composition of Soil',
            paragraphs: [
              "Soil is a dynamic natural resource composed of mineral particles (sand, silt, and clay), organic humus, water, and micro-organisms.",
              "The soil texture class (such as loam, clayey, or sandy) controls water retention profiles, drainage efficiency, and root aeration properties."
            ]
          },
          {
            sectionTitle: '2. Plant Macronutrients (NPK)',
            paragraphs: [
              "Plants require inorganic elements to survive. Primary macronutrients are Nitrogen (N) for vegetative leaf growth and protein synthesis, Phosphorus (P) for structural root development and flower blooming, and Potassium (K) for dynamic stomatal regulation and disease resistance.",
              "Optimizing soil pH is critical as it determines the solubility and absorption efficiency of these nutrients."
            ]
          }
        ]
      },
      {
        id: 'ag-ch2',
        title: 'Crop Management & Protection',
        summary: 'Modern crop rotation strategies, irrigation profiles, chemical vs biological pest management, and post-harvest storage.',
        readingTime: 11,
        content: [
          {
            sectionTitle: '1. Sustainable Farming Practices',
            paragraphs: [
              "Success in agronomy relies on active soil restoration. Crop rotation is the practice of planting different crop kinds sequentially on the same land.",
              "For example, rotating legumes (which fix atmospheric Nitrogen into soil using symbiotic rhizobia bacteria) restores nutrients without relying heavy on synthetic chemical fertilizers."
            ]
          },
          {
            sectionTitle: '2. Integrated Pest Management (IPM)',
            paragraphs: [
              "IPM is an effective and environmentally sensitive approach to crop protection. It combines biological controls (introducing natural predators like ladybugs), mechanical tactics (tillage, barriers), cultural adjustments (planting times), and selective chemical pesticide use as a last resort.",
              "This limits chemical residues entering food chains and prevents insects from developing chemical resistance genes."
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'education',
    name: 'Education',
    icon: 'GraduationCap',
    color: 'indigo',
    description: 'Cognitive learning models, classroom management tools, curriculum mapping, and modern assessment guidelines.',
    commonFormulas: [
      { name: "Difficulty Index (p)", formula: "p = N_correct / N_total", description: "Proportion of students who answered an item correctly in school examinations." },
      { name: "Discrimination Index (d)", formula: "d = p_high - p_low", description: "Measures a test item's ability to distinguish higher-performing students from lower-performing students." }
    ],
    chapters: [
      {
        id: 'edu-ch1',
        title: 'Cognitive & Behavioral Learning',
        summary: 'Theories of student learning including Pavlovian Behaviorism, Piagetian schemas, and Vygotskian scaffolding frameworks.',
        readingTime: 13,
        content: [
          {
            sectionTitle: '1. Behaviorism vs Constructivism',
            paragraphs: [
              "Behavioral learning theory suggests that learning is a reaction to external environmental stimuli, reinforced via rewards or corrective consequences (operant conditioning).",
              "Constructivism, conversely, states that learning is an active, constructive process. Students construct personalized mental models (schemas) by connecting new ideas to preexisting background knowledge."
            ]
          },
          {
            sectionTitle: '2. Vygotsky and Scaffolding',
            paragraphs: [
              "Lev Vygotsky introduced the concept of the Zone of Proximal Development (ZPD). This represents the distance between what a student can perform independently and what they can achieve with supportive guidance.",
              "Instructional scaffolding provides temporary guidance structures that are gradually removed as learners gain autonomy."
            ]
          }
        ]
      },
      {
        id: 'edu-ch2',
        title: 'Curriculum & Classroom Assessments',
        summary: 'Formative vs summative evaluations, testing validity, Bloom’s Cognitive Taxonomy categories, and rubric templates.',
        readingTime: 12,
        content: [
          {
            sectionTitle: '1. Formative and Summative Evaluations',
            paragraphs: [
              "Assessments serve distinct purposes. Formative assessments are ongoing low-stakes checkpoints (quizzes, discussions) designed to monitor learning in real-time, giving teachers data to adjust current instructions.",
              "Summative assessments are high-stakes evaluations at the end of instructional units (final exams, semester projects) used to measure cumulative knowledge acquisition against benchmark curriculum standards."
            ]
          },
          {
            sectionTitle: '2. Bloom’s Taxonomy of Learning Objectives',
            paragraphs: [
              "Bloom's updated taxonomy classifies educational learning objectives into hierarchical cognitive domains.",
              "The ladder starts with lower-order thinking (Remembering, Understanding, Applying) and progresses up to advanced higher-order cognitive tasks (Analyzing, Evaluating, Creating). Designing curriculum items across all levels is essential."
            ]
          }
        ]
      }
    ]
  }
];

export const QUESTIONS_DATA: Question[] = [
  // PHYSICS MCQs (5 items)
  {
    id: 'q-phy-1',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    topic: "Newton's Laws",
    questionText: "An object of mass 4 kg is moving horizontally under a non-zero frictionless constant net force of 12 Newtons. What is the acceleration and speed change over a 5 second interval?",
    options: [
      "Acceleration is 3 m/s², speed increase is 15 m/s",
      "Acceleration is 48 m/s², speed increase is 240 m/s",
      "Acceleration is 0.33 m/s², speed increase is 1.67 m/s",
      "Acceleration is 3 m/s², speed increase is 60 m/s"
    ],
    correctOptionIndex: 0,
    explanation: "Using Newton's Second Law: a = F_net / m = 12 N / 4 kg = 3 m/s². The change in velocity is Δv = a * Δt = 3 m/s² * 5 s = 15 m/s. Therefore, acceleration is 3 m/s² and the speed increases by 15 m/s.",
    difficulty: 'easy'
  },
  {
    id: 'q-phy-2',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    topic: "Newton's Laws",
    questionText: "A brick rests on a wooden plank. When the plank is slowly tilted, the brick begins to slide down when the tilt angle reaches 30 degrees. What is the coefficient of static friction (μs) between the brick and the plank?",
    options: [
      "μs = 0.500",
      "μs = 0.577 (tan 30°)",
      "μs = 0.866 (cos 30°)",
      "μs = 0.250"
    ],
    correctOptionIndex: 1,
    explanation: "In static equilibrium on an incline, the gravitational component pulling the object down the slope (mg sin θ) equals the maximum static frictional force resisting it (μs mg cos θ). Solving for μs gets μs = sin θ / cos θ = tan θ. For 30°, tan(30°) ≈ 0.577.",
    difficulty: 'medium'
  },
  {
    id: 'q-phy-3',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    topic: "Electrostatics",
    questionText: "Two identical metal spheres carry charges of +8 μC and -4 μC respectively. If they are brought into contact, allowed to share charge, and then returned to their initial separation distance, how does the magnitude of the force between them change?",
    options: [
      "The force becomes attractive and increases",
      "The force remains the same",
      "The force becomes repulsive and is 1/8 of its original magnitude",
      "The force becomes repulsive and is equal to 9/32 of its original magnitude"
    ],
    correctOptionIndex: 3,
    explanation: "Initially, proportional force is F1 ∝ |+8 * -4| = 32. Since they carry opposite charges, it is attractive. When touched, charge distributes equally: (+8 + -4)/2 = +2 μC on each sphere. The new force is F2 ∝ |+2 * +2| = 4. Ratio F2 / F1 = 4 / 32 = 1/8. Wait, original force is proportional to 32, new force proportional to 4. 4/32 = 1/8. The force is now repulsive (both are +2 μC) and its magnitude is 1/8 (or 4/32 = 0.125) of its original. Option 3 says '1/8 of its original' which is correct!",
    difficulty: 'hard'
  },
  {
    id: 'q-phy-4',
    subjectId: 'physics',
    chapterId: 'phy-ch2',
    topic: "Ohm's Law",
    questionText: "A solid resistance block of R = 15 Ω is connected to a 120 V voltage source. Calculate the current I passing through, and the electrical power dissipated as heat energy.",
    options: [
      "I = 8 A, Power = 960 Watts",
      "I = 15 A, Power = 1800 Watts",
      "I = 8 A, Power = 120 Watts",
      "I = 10 A, Power = 1200 Watts"
    ],
    correctOptionIndex: 0,
    explanation: "According to Ohm's Law: I = V / R = 120 V / 15 Ω = 8 A. Power dissipated: P = V * I = 120 V * 8 A = 960 W (or I² * R = 64 * 15 = 960 W).",
    difficulty: 'easy'
  },
  {
    id: 'q-phy-5',
    subjectId: 'physics',
    chapterId: 'phy-ch1',
    topic: "Mechanics",
    questionText: "A satellite orbits the Earth in a stable circular trajectory. If the orbital speed is doubled while maintaining circular motion, how must the orbital radius be adjusted?",
    options: [
      "The radius must be doubled",
      "The radius must be halved",
      "The radius must be reduced to 1/4 of its original value",
      "The radius must be quadrupled"
    ],
    correctOptionIndex: 2,
    explanation: "Orbital velocity is v = √(G*M / r). Squaring both sides shows v² = G*M / r, meaning the orbital radius is inversely proportional to the square of orbital velocity: r ∝ 1 / v². Setting v_new = 2v leads to r_new = 1 / (2v)² = 1 / 4v², which is 1/4 of the original radius.",
    difficulty: 'hard'
  },

  // CHEMISTRY MCQs (5 items)
  {
    id: 'q-chem-1',
    subjectId: 'chemistry',
    chapterId: 'chem-ch1',
    topic: "Atomic Structure",
    questionText: "Which quantum number specifies the primary energy level of an electron shell and its average distance from the atomic nucleus?",
    options: [
      "The Magnetic quantum number (ml)",
      "The Principal quantum number (n)",
      "The Angular Momentum quantum number (l)",
      "The Spin quantum number (ms)"
    ],
    correctOptionIndex: 1,
    explanation: "The Principal quantum number (n) defines the main energy shell or orbital level of the electron. Integer values start from n=1, representing the shell closest to the nucleus.",
    difficulty: 'easy'
  },
  {
    id: 'q-chem-2',
    subjectId: 'chemistry',
    chapterId: 'chem-ch2',
    topic: "Kinetics & Equilibrium",
    questionText: "For the exothermic gas-phase reaction N₂ (g) + 3H₂ (g) ⇌ 2NH₃ (g), which of the following stress conditions will shift the equilibrium position to the right to maximize Ammonia yield?",
    options: [
      "Decreasing the total system pressure",
      "Increasing the reaction temperature",
      "Increasing pressure and decreasing temperature",
      "Removing nitrogen reactant from the reaction vessel"
    ],
    correctOptionIndex: 2,
    explanation: "According to Le Chatelier's Principle, high pressure favors the side with fewer gas molecules (2 molecules of NH3 vs 4 molecules of reactants). Since the reaction is exothermic, lowering the temperature helps absorb the heat stress, shifting the reaction to the exothermic forward direction (right).",
    difficulty: 'medium'
  },
  {
    id: 'q-chem-3',
    subjectId: 'chemistry',
    chapterId: 'chem-ch1',
    topic: "Atomic Structure",
    questionText: "What represents the correct ground-state electron configuration of a neutral transition metal Chromium atom (atomic number Z = 24)?",
    options: [
      "[Ar] 4s² 3d⁴",
      "[Ar] 4s¹ 3d⁵",
      "[Ar] 4s⁰ 3d⁶",
      "[Ar] 4s² 3d⁵"
    ],
    correctOptionIndex: 1,
    explanation: "Chromium is a classic exception to standard Aufbau orbital filling. A half-filled d-subshell (3d⁵) paired with a half-filled s-subshell (4s¹) provides extra quantum mechanical stability resulting from lower exchange energy and symmetric charge distribution. Thus, its ground-state configuration is [Ar] 4s¹ 3d⁵.",
    difficulty: 'hard'
  },
  {
    id: 'q-chem-4',
    subjectId: 'chemistry',
    chapterId: 'chem-ch2',
    topic: "Equilibrium",
    questionText: "If a solution's hydroxide ion concentration [OH⁻] is measured to be 1.0 × 10⁻⁴ M at 25°C, what is the pH of this solution?",
    options: [
      "pH = 4",
      "pH = 10",
      "pH = 14",
      "pH = 7"
    ],
    correctOptionIndex: 1,
    explanation: "pOH = -log[OH⁻] = -log(1.0 × 10⁻⁴) = 4. Since pH + pOH = 14 at 25°C, the pH is equal to 14 - 4 = 10. The solution is basic.",
    difficulty: 'medium'
  },
  {
    id: 'q-chem-5',
    subjectId: 'chemistry',
    chapterId: 'chem-ch2',
    topic: "Kinetics",
    questionText: "A first-order chemical reaction has a rate constant k equal to 0.0347 min⁻¹. What is the half-life of this reaction?",
    options: [
      "20 minutes",
      "10 minutes",
      "28.8 minutes",
      "34.7 minutes"
    ],
    correctOptionIndex: 0,
    explanation: "For a first-order reaction, the half-life formula is t_1/2 = ln(2) / k ≈ 0.693 / k. Substituting k = 0.0347 min⁻¹ yields: t_1/2 = 0.693 / 0.0347 ≈ 20 minutes.",
    difficulty: 'medium'
  },

  // MATHEMATICS MCQs (5 items)
  {
    id: 'q-math-1',
    subjectId: 'math',
    chapterId: 'math-ch1',
    topic: "Calculus",
    questionText: "Evaluate the derivative of the algebraic function f(x) = (3x² + 2x) sin(x) with respect to variable x.",
    options: [
      "f'(x) = (6x + 2) sin(x)",
      "f'(x) = (6x + 2) cos(x)",
      "f'(x) = (6x + 2) sin(x) + (3x² + 2x) cos(x)",
      "f'(x) = (6x + 2) sin(x) - (3x² + 2x) cos(x)"
    ],
    correctOptionIndex: 2,
    explanation: "Using the Product Rule: d/dx [u · v] = u'v + uv'. Let u = 3x² + 2x (so u' = 6x + 2) and v = sin(x) (so v' = cos(x)). Substituting these into the formula yields f'(x) = (6x + 2) sin(x) + (3x² + 2x) cos(x).",
    difficulty: 'medium'
  },
  {
    id: 'q-math-2',
    subjectId: 'math',
    chapterId: 'math-ch1',
    topic: "Calculus",
    questionText: "Find the limit as x approaches 3 of the expression: (x² - 9) / (x² - 5x + 6).",
    options: [
      "0",
      "Limit equals 6",
      "Limit does not exist",
      "Limit equals 3"
    ],
    correctOptionIndex: 1,
    explanation: "Substituting x=3 directly yields 0/0 (indeterminate form). Factor the numerator and denominator: (x² - 9) = (x - 3)(x + 3), and (x² - 5x + 6) = (x - 3)(x - 2). Cancel the shared factor (x - 3) to get (x + 3) / (x - 2). Now substitute x=3: (3 + 3) / (3 - 2) = 6 / 1 = 6.",
    difficulty: 'easy'
  },
  {
    id: 'q-math-3',
    subjectId: 'math',
    chapterId: 'math-ch2',
    topic: "Linear Algebra",
    questionText: "What is the determinant of the 2x2 matrix A = [[4, 6], [2, 5]]?",
    options: [
      "det(A) = 32",
      "det(A) = 8",
      "det(A) = -8",
      "det(A) = 20"
    ],
    correctOptionIndex: 1,
    explanation: "The determinant of a 2x2 matrix [[a, b], [c, d]] is computed as a·d - b·c. Here: (4 · 5) - (6 · 2) = 20 - 12 = 8.",
    difficulty: 'easy'
  },
  {
    id: 'q-math-4',
    subjectId: 'math',
    chapterId: 'math-ch1',
    topic: "Calculus",
    questionText: "Evaluate the definite integral of f(x) = 3x² + 2x from x = 1 to x = 3.",
    options: [
      "Integral value is 34",
      "Integral value is 26",
      "Integral value is 42",
      "Integral value is 18"
    ],
    correctOptionIndex: 0,
    explanation: "Find the antiderivative: F(x) = ∫(3x² + 2x)dx = x³ + x². Apply the Fundamental Theorem of Calculus from 1 to 3: F(3) = 3³ + 3² = 27 + 9 = 36. F(1) = 1³ + 1² = 2. F(3) - F(1) = 36 - 2 = 34.",
    difficulty: 'medium'
  },
  {
    id: 'q-math-5',
    subjectId: 'math',
    chapterId: 'math-ch2',
    topic: "Linear Algebra",
    questionText: "If matrix A is an n x n orthogonal matrix, which of the following statements regarding its transpose A^T and determinant is true?",
    options: [
      "A^T = A and det(A) must be 0",
      "A^T = A^-1 and det(A) is either +1 or -1",
      "A^T = -A and det(A) is 1",
      "A is not invertible"
    ],
    correctOptionIndex: 1,
    explanation: "An orthogonal matrix is defined by the property A^T · A = I, which implies that A^T is equal to the inverse of A (A^-1). Furthermore, det(A^T · A) = det(I) => det(A^T) · det(A) = 1. Since det(A^T) = det(A), we get det(A)² = 1, meaning det(A) is either +1 or -1.",
    difficulty: 'hard'
  },

  // BIOLOGY MCQs (5 items)
  {
    id: 'q-bio-1',
    subjectId: 'biology',
    chapterId: 'bio-ch1',
    topic: "Cell Biology",
    questionText: "Which organelle is bounded by a double membrane system, contains its own circular DNA genome, and is the primary site of oxidative metabolic ATP synthesis?",
    options: [
      "The Golgi Apparatus",
      "The Rough Endoplasmic Reticulum",
      "The Mitochondrion",
      "The Lysosome"
    ],
    correctOptionIndex: 2,
    explanation: "The mitochondrion is known as the powerhouse of the cell. It features a unique double-membrane boundary, folded inner cristae where the electron transport chain resides, and its own autonomous circular mitochondrial DNA.",
    difficulty: 'easy'
  },
  {
    id: 'q-bio-2',
    subjectId: 'biology',
    chapterId: 'bio-ch2',
    topic: "Genetics",
    questionText: "During the process of protein synthesis, what critical role does the transfer RNA (tRNA) fulfill in the ribosome space?",
    options: [
      "It serves as a permanent architectural copy of the nuclear genome",
      "It translates and carries specific amino acids to coordinate with matching codons on mRNA",
      "It enzymatically synthesizes the primary DNA strands during cell division",
      "It serves as the cellular membrane receptor for active transports"
    ],
    correctOptionIndex: 1,
    explanation: "tRNA molecules operate as molecular adapters. Each tRNA carries a specific amino acid on one end and presents a corresponding anticodon on the other, reading matching triplet codons along the mRNA template during translation.",
    difficulty: 'medium'
  },
  {
    id: 'q-bio-3',
    subjectId: 'biology',
    chapterId: 'bio-ch2',
    topic: "Genetics",
    questionText: "In a monohyrbid genetic cross between two heterozygous plants (Tt x Tt) demonstrating incomplete dominance, what outcome ratios of phenotypes do we expect in the F1 progeny?",
    options: [
      "3 : 1 dominant-to-recessive ratio",
      "9 : 3 : 3 : 1 phenotypic distribution",
      "1 : 2 : 1 ratio of three distinct phenotypes",
      "All identical F1 phenotypes"
    ],
    correctOptionIndex: 2,
    explanation: "Under incomplete dominance, the heterozygous phenotype is an intermediate blend of both homozygous conditions (e.g., pink flowers from red and white parents). The genotypic ratio is 1 TT : 2 Tt : 1 tt, which corresponds directly to a 1 : 2 : 1 ratio of phenotypes.",
    difficulty: 'medium'
  },
  {
    id: 'q-bio-4',
    subjectId: 'biology',
    chapterId: 'bio-ch1',
    topic: "Cell Biology",
    questionText: "When animal cells are submerged inside an extremely hypertonic salt solution, what physical reaction and morphology changes will occur?",
    options: [
      "Water diffuses out of the cells, causing them to shrink and shrivel (crenation)",
      "Water rushes into the cells, causing them to swell and lyse (burst)",
      "The cell wall expands to absorb the excessive salt concentration",
      "No net water displacement takes place, leaving cells unaffected"
    ],
    correctOptionIndex: 0,
    explanation: "A hypertonic solution has a higher solute concentration than the cell interior. Osmosis causes quick water movement out of cell chambers into the surroundings, causing animal red blood cells to shrivel (crenation) due to dehydration.",
    difficulty: 'medium'
  },
  {
    id: 'q-bio-5',
    subjectId: 'biology',
    chapterId: 'bio-ch2',
    topic: "Genetics",
    questionText: "Which enzymes are responsible for (1) unwinding the double helix parent strands, and (2) sealing structural breaks in the sugar-phosphate backbone during DNA replication?",
    options: [
      "DNA Polymerase III and RNA Primase",
      "Helicase and DNA Ligase",
      "Topoisomerase and Helicase",
      "RNA Polymerase and Restrictive Endonucleases"
    ],
    correctOptionIndex: 1,
    explanation: "Helicase breaks the hydrogen bonds holding base pairs together, unwinding the double-helix. DNA Ligase seals gaps in the sugar-phosphate backbone by forming covalent phosphodiester bonds, especially on the fragmented lagging strand (Okazaki fragments).",
    difficulty: 'hard'
  },

  // AGRICULTURE MCQs (5 items)
  {
    id: 'q-ag-1',
    subjectId: 'agriculture',
    chapterId: 'ag-ch1',
    topic: "Soil Science",
    questionText: "What are the three core soil mineral particles sorted in order of increasing physical scale size?",
    options: [
      "Silt < Sand < Clay",
      "Clay < Silt < Sand",
      "Sand < Silt < Clay",
      "Humus < Silt < Clay"
    ],
    correctOptionIndex: 1,
    explanation: "Soil particles are categorized strictly by diameter. Clay is the finest (< 0.002 mm), followed by silt (0.002 - 0.05 mm), and sand is the coarsest (0.05 - 2.0 mm). Thus, the correct ascending size sequence is Clay < Silt < Sand.",
    difficulty: 'easy'
  },
  {
    id: 'q-ag-2',
    subjectId: 'agriculture',
    chapterId: 'ag-ch1',
    topic: "Macronutrients",
    questionText: "A crop exhibits severe stunting of vegetative growth and chlorosis (yellowing) of older lower leaves. Which primary nutrient deficiency is the most probable cause?",
    options: [
      "Phosphorus (P) deficiency",
      "Potassium (K) deficiency",
      "Nitrogen (N) deficiency",
      "Calcium (Ca) deficiency"
    ],
    correctOptionIndex: 2,
    explanation: "Nitrogen is a highly mobile nutrient required for leaf chlorophyll and vegetative biomass replication. When deficient, plants mobilize internal nitrogen from older lower leaves to feed newer canopy growth, manifesting as lower leaf chlorosis and stunted rate.",
    difficulty: 'medium'
  },
  {
    id: 'q-ag-3',
    subjectId: 'agriculture',
    chapterId: 'ag-ch2',
    topic: "Sustainable Farming",
    questionText: "Why is incorporating leguminous crops (e.g. soybeans, alfalfa) into crop rotation cycles highly beneficial to overall soil health?",
    options: [
      "They repel all flying insect pests from the cultivated acreage",
      "They host symbiotic Rhizobia bacteria that fix atmospheric nitrogen gas into plant-absorbable ammonium",
      "They actively reduce soil water runoff speeds via surface leaves",
      "They neutralize highly alkaline soils by secreting carbon reserves"
    ],
    correctOptionIndex: 1,
    explanation: "Legumes have a symbiotic relationship with Rhizobia genus bacteria in root nodules. This bacteria captures unreactive N₂ gas from soil pockets and converts it into bio-available nitrogen compounds, which naturally enriches the field for subsequent crops.",
    difficulty: 'medium'
  },
  {
    id: 'q-ag-4',
    subjectId: 'agriculture',
    chapterId: 'ag-ch2',
    topic: "Pest Management",
    questionText: "Which of the following practices illustrates a classic cultural control mechanism in an Integrated Pest Management (IPM) campaign?",
    options: [
      "Spraying a broad-spectrum organophosphate chemical pesticide in high volumes",
      "Releasing ladybugs into fields to consume aphids",
      "Adjusting sowing dates to avoid the peak emergence window of a target pest",
      "Building mechanical netting cages over entire crop canopies"
    ],
    correctOptionIndex: 2,
    explanation: "Cultural control involves adjusting standard agricultural routines (like crop density, planting dates, or water management) to create environments unfavorable to pests, reducing pest survival parameters naturally.",
    difficulty: 'hard'
  },
  {
    id: 'q-ag-5',
    subjectId: 'agriculture',
    chapterId: 'ag-ch1',
    topic: "Agribusiness",
    questionText: "When crop production experiences high yields across a region, classical economic supply and demand curves predict that the equilibrium market price will:",
    options: [
      "Increase due to abundant premium crop grading",
      "Decrease because supply shifts right, creating a surplus if demand is steady",
      "Remain completely stagnant",
      "Double due to increased agribusiness marketing leverage"
    ],
    correctOptionIndex: 1,
    explanation: "A high regional yield shifts the supply curve to the right. Absent a corresponding surge in demand, this increased supply creates a temporary market surplus, driving downward pressure on the market price.",
    difficulty: 'medium'
  },

  // EDUCATION MCQs (5 items)
  {
    id: 'q-edu-1',
    subjectId: 'education',
    chapterId: 'edu-ch1',
    topic: "Learning Theories",
    questionText: "Which cognitive stage in Jean Piaget's theory of development describes a child's ability to think logically about concrete events and grasp conservation principles (typically ages 7-11)?",
    options: [
      "The Sensorimotor Stage",
      "The Preoperational Stage",
      "The Concrete Operational Stage",
      "The Formal Operational Stage"
    ],
    correctOptionIndex: 2,
    explanation: "The Concrete Operational Stage (usually ages 7 to 11) is when children begin thinking logically about physical occurrences, understand the conservation of volume and mass, but still struggle with purely abstract or hypothetical-inductive reasoning.",
    difficulty: 'easy'
  },
  {
    id: 'q-edu-2',
    subjectId: 'education',
    chapterId: 'edu-ch1',
    topic: "Learning Theories",
    questionText: "In Lev Vygotsky's sociocultural framework, what is represented by the 'Zone of Proximal Development' (ZPD)?",
    options: [
      "The physical classroom seating boundary that maximizes collaborative peer interactions",
      "The spectrum of challenges a student cannot complete alone but can perform successfully with expert scaffolding",
      "A biological developmental milestone where motor skills become integrated",
      "The maximum curriculum depth a school district permits"
    ],
    correctOptionIndex: 1,
    explanation: "ZPD represents the educational sweet spot where learning occurs. It spans tasks that are too complex for a student to accomplish independently, but achievable with guidance and scaffolding support from a peer or teacher.",
    difficulty: 'medium'
  },
  {
    id: 'q-edu-3',
    subjectId: 'education',
    chapterId: 'edu-ch2',
    topic: "Assessments",
    questionText: "Which grading and assessment scenario is a prime example of a 'Formative Assessment'?",
    options: [
      "A final comprehensive end-of-year standardized state exam",
      "An unannounced mid-lesson digital poll designed to gauge immediate comprehension and guide subsequent instruction adjustments",
      "A high-stakes practical laboratory test accounting for 30% of a semester grade",
      "An entrance portfolio reviewed by university admissions boards"
    ],
    correctOptionIndex: 1,
    explanation: "Formative assessments are ongoing checkpoint mechanisms used to map and feedback student gains during the unit. They are low-stakes, interactive diagnostic indicators enabling teachers to pivot teaching methods.",
    difficulty: 'easy'
  },
  {
    id: 'q-edu-4',
    subjectId: 'education',
    chapterId: 'edu-ch2',
    topic: "Curriculum Mapping",
    questionText: "Which verb from Bloom's Revised Cognitive Taxonomy targets the highest level of cognitive skill processing levels?",
    options: [
      "Applying standard scientific procedures",
      "Remembering historical sequence milestones",
      "Evaluating competing systemic reviews",
      "Creating an autonomous solution framework"
    ],
    correctOptionIndex: 3,
    explanation: "In Bloom's Revised Taxonomy, the hierarchical domains are: (1) Remember, (2) Understand, (3) Apply, (4) Analyze, (5) Evaluate, and (6) Create. 'Creating' is the peak domain, demanding synthesis and generation of original ideas.",
    difficulty: 'medium'
  },
  {
    id: 'q-edu-5',
    subjectId: 'education',
    chapterId: 'edu-ch2',
    topic: "Assessments",
    questionText: "In psychometrics, if a test item has a difficulty index of p = 0.95 and a discrimination index of d = 0.05, which of the following actions is highly recommended for the next test cycle?",
    options: [
      "Keep the item as it clearly distinguishes talented achievers from low-tier students",
      "Revise or discard the item, as it is excessively easy and fails to discriminate top performers",
      "Increase the timing of the item to help struggling students",
      "Change the topic of the item to a more difficult chapter"
    ],
    correctOptionIndex: 1,
    explanation: "A high difficulty index (p = 0.95) indicates 95% of students solved it correctly, making it extremely easy. A discrimination index of d = 0.05 means it does not help distinguish between top/bottom quartiles. It should be revised or removed from the summative test.",
    difficulty: 'hard'
  }
];

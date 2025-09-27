const quizData = [
  // --- KINEMATICS ---
  {
    subject: "Kinematics",
    question: "Which pair correctly identifies a vector and a scalar quantity?",
    options: [
      "A) Distance and Speed",
      "B) Displacement and Velocity",
      "C) Distance and Velocity",
      "D) Displacement and Speed",
    ],
    answer: "B) Displacement and Velocity",
    explanation:
      "Displacement is a vector quantity, having both magnitude and direction [1]. Velocity is the rate of change of displacement, making it a vector [2]. Conversely, Distance and Speed are defined as scalar quantities, only having magnitude [1, 2].",
  },
  {
    subject: "Kinematics",
    question:
      "In constant acceleration 1D motion, what physical quantity is represented by the slope of a position vs. time graph?",
    options: ["A) Acceleration", "B) Speed", "C) Velocity", "D) Displacement"],
    answer: "C) Velocity",
    explanation:
      "The slope ($m$) of a position ($d$) vs. time ($t$) graph is calculated as $Delta d / Delta t$, which represents the rate of change of displacement, or velocity ($v$) [2, 3].",
  },
  {
    subject: "Kinematics",
    question:
      "What is the acceleration experienced by an object in freefall, ignoring air resistance?",
    options: [
      "A) $0 , m/s^2$",
      "B) $9.80 , m/s^2$ upwards",
      "C) $9.80 , m/s^2$ downwards",
      "D) Varies depending on the mass of the object",
    ],
    answer: "C) $9.80 , m/s^2$ downwards",
    explanation:
      "Free fall is defined as when an object is moving only under the influence of gravity [4]. Any object thrown up, down, or dropped has this constant acceleration, defined as $mathbf{g = 9.80 , m/s^2}$ downwards [4].",
  },
  // --- DYNAMICS & FORCES ---
  {
    subject: "Dynamics",
    question:
      "According to Newton's Third Law, if player Al applies a 1500 N force on Bob, what is the magnitude of the force Bob applies back on Al?",
    options: [
      "A) Greater than 1500 N",
      "B) 0 N, as Al is the one applying the action force",
      "C) 1500 N",
      "D) 75 N (Al's mass)",
    ],
    answer: "C) 1500 N",
    explanation:
      "Newton’s Third Law states that whenever one body exerts a force on a second body, the first body experiences a force that is **equal in magnitude and opposite in direction** to the force that it exerts [5]. Therefore, the force on Al is 1500 N [6].",
  },
  {
    subject: "Dynamics",
    question:
      "Which term is the quantitative measure of an object's inertia (its resistance to change in motion)?",
    options: ["A) Weight", "B) Velocity", "C) Mass", "D) Acceleration"],
    answer: "C) Mass",
    explanation:
      "Inertia is the property of objects to remain in constant motion or rest [7]. Mass is specifically defined as the measure of inertia [7, 8].",
  },
  {
    subject: "Dynamics",
    question:
      "Centripetal Force ($F_C$) is not a fundamental force. If a car is rounding a curve on a level road, which force typically acts as the centripetal force?",
    options: [
      "A) Normal Force",
      "B) Gravity (Weight)",
      "C) Tension",
      "D) Friction",
    ],
    answer: "D) Friction",
    explanation:
      "Centripetal Force is not a new, separate force created by nature [9]. It must be provided by some other force. For a car on a curve, friction provides this force. For a satellite, gravity provides it [9].",
  },
  // --- WORK, ENERGY, POWER ---
  {
    subject: "Work and Energy",
    question:
      "If a person carries books (200 N force upward) down a 100-m hall (displacement horizontal), how much work is done on the books?",
    options: [
      "A) $20,000 , J$",
      "B) $200 , J$",
      "C) $0 , J$",
      "D) $-20,000 , J$",
    ],
    answer: "C) $0 , J$",
    explanation:
      "Work ($W$) is calculated as $W = Fd cos \theta$ [10]. If the force (lifting the books) is vertical and the displacement (walking down the hall) is horizontal, the angle $\theta$ is $90^circ$. Since $cos 90^circ = 0$, the work done is 0 J [11].",
  },
  {
    subject: "Work and Energy",
    question:
      "The quantity defined as the rate that work is done, or the rate that energy is changing, is:",
    options: ["A) Kinetic Energy", "B) Momentum", "C) Force", "D) Power"],
    answer: "D) Power",
    explanation:
      "Power ($P$) is defined as the rate that work is done, or the rate that energy is changing. Its formula is $mathbf{P = W/t}$, and the unit is the Watt (W) (joule/s) [12].",
  },
  {
    subject: "Work and Energy",
    question:
      "What is the key governing principle when kinetic energy and potential energy are the only forms of energy present in a system?",
    options: [
      "A) Newton's Second Law",
      "B) Conservation of Mechanical Energy",
      "C) Impulse-Momentum Theorem",
      "D) Law of Universal Gravitation",
    ],
    answer: "B) Conservation of Mechanical Energy",
    explanation:
      "The Conservation of Mechanical Energy states that if there is only kinetic and potential energy, the total mechanical energy ($KE_f + PE_f$) is constant ($mathbf{KE_f + PE_0 = KE_0 + PE_f}$) [13].",
  },
  // --- ELECTRICITY ---
  {
    subject: "Electricity",
    question:
      "A small computer speaker operates at 12 V and uses 200 mA (0.20 A) of current. What is the resistance ($R$) of the speaker according to Ohm's Law?",
    options: [
      "A) $2.4 , Omega$",
      "B) $60 , Omega$",
      "C) $120 , Omega$",
      "D) $2400 , Omega$",
    ],
    answer: "B) $60 , Omega$",
    explanation:
      "Ohm's Law is $mathbf{V = IR}$ [14]. Rearranging to solve for resistance: $R = V/I$. $R = 12 , V / 0.20 , A = 60 , Omega$ [14].",
  },
  {
    subject: "Electricity",
    question:
      "In a series circuit containing multiple resistors, how is the total current related to the individual currents in the devices?",
    options: [
      "A) The current divides among the resistors.",
      "B) The current is the same through each device.",
      "C) The current is inversely proportional to the resistance of each device.",
      "D) The total current equals the sum of the individual currents.",
    ],
    answer: "B) The current is the same through each device.",
    explanation:
      "In series wiring, devices are on a single loop, and the **same current ($I$) flows through each device** [15].",
  },
  {
    subject: "Electricity",
    question:
      "If two resistors ($R_1 = 1004 , Omega$ and $R_2 = 101 , Omega$) are connected in parallel, the equivalent resistance ($R_P$) will be:",
    options: [
      "A) Larger than $1004 , Omega$",
      "B) Between $101 , Omega$ and $1004 , Omega$",
      "C) Exactly $1105 , Omega$",
      "D) Smaller than $101 , Omega$",
    ],
    answer: "D) Smaller than $101 , Omega$",
    explanation:
      "In a parallel circuit, the overall equivalent resistance is always **smaller than the resistance of the smallest individual branch** [16, 17]. (The calculated $R_P$ is $91.8 , Omega$ [17]).",
  },
  // --- WAVES & SOUND ---
  {
    subject: "Waves and Sound",
    question:
      "Sound waves are characterized by the particles moving parallel to the direction of wave travel. This classifies sound as a:",
    options: [
      "A) Transverse wave",
      "B) Electromagnetic wave",
      "C) Standing wave",
      "D) Longitudinal wave",
    ],
    answer: "D) Longitudinal wave",
    explanation:
      "Sound is a longitudinal wave, where the disturbance (compression and rarefaction) and the direction of wave travel are parallel [18, 19].",
  },
  {
    subject: "Waves and Sound",
    question:
      "In the context of sound, the brain interprets the wave's frequency as which subjective property?",
    options: ["A) Loudness", "B) Amplitude", "C) Intensity", "D) Pitch"],
    answer: "D) Pitch",
    explanation:
      "The brain interprets the **frequency** of sound as **pitch** (high frequency = high pitch) [20]. Loudness is interpreted from the pressure amplitude [21].",
  },
  {
    subject: "Waves and Sound",
    question:
      "An observer hears an ambulance siren drop in pitch as it drives away. This phenomenon, known as the Doppler effect, occurs because the waves reaching the observer are:",
    options: [
      "A) Moving faster than the source",
      "B) Closer together (shorter wavelength)",
      "C) Farther apart (longer wavelength)",
      "D) Traveling in a circular path",
    ],
    answer: "C) Farther apart (longer wavelength)",
    explanation:
      "When a sound source is moving away, the waves are farther apart behind the source, resulting in a **lower frequency** and therefore a lower pitch [22].",
  },
];

// --- JAVASCRIPT FUNCTIONS ---

function loadQuiz() {
  const quizContainer = document.getElementById("quiz-container");
  const submitBtn = document.getElementById("submit-btn");
  quizContainer.innerHTML = "";

  quizData.forEach((q, index) => {
    const block = document.createElement("div");
    block.className = "question-block";
    block.innerHTML = `
            <h3>${index + 1}. ${q.subject}</h3>
            <p>${q.question}</p>
            <div class="options">
                ${q.options
                  .map(
                    (option, i) => `
                    <label>
                        <input type="radio" name="q${index}" value="${option}">
                        ${option}
                    </label>
                `
                  )
                  .join("")}
            </div>
        `;
    quizContainer.appendChild(block);
  });

  submitBtn.style.display = "block";
}

function submitQuiz() {
  let score = 0;
  const notesContent = document.getElementById("notes-content");
  const resultsDiv = document.getElementById("results");
  const scoreDisplay = document.getElementById("score-display");
  const totalQuestions = quizData.length;

  notesContent.innerHTML = ""; // Clear previous notes

  quizData.forEach((q, index) => {
    const selectedOption = document.querySelector(
      `input[name="q${index}"]:checked`
    );
    let userAnswer = null;
    let isCorrect = false;

    if (selectedOption) {
      userAnswer = selectedOption.value;
      if (userAnswer === q.answer) {
        score++;
        isCorrect = true;
      }
    }

    // Display detailed explanation/notes
    const noteItem = document.createElement("div");
    noteItem.className = "note-item" + (isCorrect ? " correct" : "");

    let feedback = `
            <h3>Question ${index + 1}. ${q.subject}</h3>
            <p><strong>Question:</strong> ${q.question}</p>
            <p><span class="correct-answer">Correct Answer:</span> ${
              q.answer
            }</p>
            <p><strong>Your Answer:</strong> ${
              userAnswer
                ? `<span class="user-answer ${
                    isCorrect ? "" : "incorrect"
                  }">${userAnswer}</span>`
                : "— Not answered —"
            }</p>
            <p><strong>Detailed Explanation:</strong> ${q.explanation}</p>
        `;

    noteItem.innerHTML = feedback;
    notesContent.appendChild(noteItem);
  });

  // Display results
  scoreDisplay.textContent = `You scored ${score} out of ${totalQuestions} (${(
    (score / totalQuestions) *
    100
  ).toFixed(0)}%).`;
  resultsDiv.style.display = "block";

  // Scroll to results
  resultsDiv.scrollIntoView({ behavior: "smooth" });
}

// Initialize the quiz when the page loads
window.onload = loadQuiz;

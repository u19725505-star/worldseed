(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const chapters = Array.from(document.querySelectorAll("[data-demo-chapter]"));
  const links = Array.from(document.querySelectorAll("[data-demo-step]"));
  const status = $("demoStatus");
  const bar = $("demoProgressBar");
  const label = $("demoProgressLabel");
  const count = $("demoProgressCount");
  const counter = $("demoChapterCounter");
  const play = $("demoPlay");
  const pause = $("demoPause");
  const stop = $("demoStop");
  const voiceToggle = $("demoVoiceEnabled");

  if (!chapters.length || !status || !play || !pause || !stop) {
    console.error("WORLDSEED demo: required page elements are missing.");
    if (status) status.textContent = "The guided demo could not initialize. Reload the page or open the subject lessons directly.";
    return;
  }

  let current = 0;
  let autoplay = false;
  let paused = false;
  let utterance = null;

  const chapterNames = ["WELCOME", "MATH STUDIO", "SCIENCE LAB", "LANGUAGE BRIDGE", "LEARNING UNIVERSE"];
  const narration = chapters.map((chapter) => {
    const notes = chapter.querySelector(".demo-speaker-notes");
    return (notes ? notes.textContent : chapter.innerText).replace(/^Judge narration:\s*/, "").trim();
  });

  const hasSpeech = () =>
    "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  function setStatus(message) {
    status.textContent = message;
  }

  function stopSpeech() {
    if (hasSpeech()) window.speechSynthesis.cancel();
    utterance = null;
    paused = false;
    pause.textContent = "Pause voice";
  }

  function render() {
    chapters.forEach((chapter, index) => {
      chapter.hidden = index !== current;
    });
    links.forEach((link, index) => {
      link.classList.toggle("active", index === current);
      link.setAttribute("aria-current", index === current ? "step" : "false");
    });
    if (bar) bar.style.width = ((current + 1) / chapters.length * 100) + "%";
    if (label) label.textContent = chapterNames[current] || ("CHAPTER " + (current + 1));
    if (count) count.textContent = (current + 1) + " / " + chapters.length;
    if (counter) counter.textContent = "Chapter " + (current + 1) + " of " + chapters.length;
    if ($("demoPrev")) $("demoPrev").disabled = current === 0;
    if ($("demoNext")) $("demoNext").textContent = current === chapters.length - 1 ? "Finish tour ✓" : "Next chapter →";
  }

  function finishTour() {
    autoplay = false;
    paused = false;
    play.textContent = "▶ Play narration again";
    pause.disabled = true;
    stop.disabled = true;
    pause.textContent = "Pause voice";
    setStatus("Guided narration complete. Revisit a chapter or ask the AI guide below.");
  }

  function speakCurrentChapter() {
    if (!voiceToggle || !voiceToggle.checked) {
      autoplay = false;
      pause.disabled = true;
      stop.disabled = true;
      setStatus("Voice narration is off. Read the speaker notes or use the chapter buttons to continue.");
      return;
    }
    if (!hasSpeech()) {
      autoplay = false;
      pause.disabled = true;
      stop.disabled = true;
      setStatus("This browser does not provide speech playback. The chapter text and navigation still work; try Safari's Speak Screen or read the notes.");
      return;
    }

    stopSpeech();
    utterance = new window.SpeechSynthesisUtterance(narration[current]);
    utterance.lang = "en-US";
    utterance.rate = 0.94;
    utterance.onstart = () => setStatus("Narrating chapter " + (current + 1) + " of " + chapters.length + "…");
    utterance.onend = () => {
      utterance = null;
      if (autoplay && !paused) advanceAfterChapter();
    };
    utterance.onerror = () => {
      utterance = null;
      autoplay = false;
      pause.disabled = true;
      stop.disabled = true;
      setStatus("Device speech playback was blocked or unavailable. You can still navigate and read the speaker notes.");
    };
    window.speechSynthesis.speak(utterance);
  }

  function advanceAfterChapter() {
    if (current < chapters.length - 1) {
      current += 1;
      render();
      speakCurrentChapter();
    } else {
      finishTour();
    }
  }

  function goToChapter(index) {
    stopSpeech();
    autoplay = false;
    pause.disabled = true;
    stop.disabled = true;
    current = Math.max(0, Math.min(chapters.length - 1, index));
    render();
    setStatus("Chapter " + (current + 1) + " selected. Press Start narrated demo to hear it.");
  }

  play.addEventListener("click", () => {
    current = 0;
    autoplay = true;
    paused = false;
    play.textContent = "▶ Restart narration";
    pause.disabled = false;
    stop.disabled = false;
    render();
    speakCurrentChapter();
  });

  pause.addEventListener("click", () => {
    if (!hasSpeech()) {
      setStatus("Speech playback is not available in this browser. Use the chapter navigation and speaker notes.");
      return;
    }
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      paused = false;
      pause.textContent = "Pause voice";
      setStatus("Narration resumed.");
    } else {
      window.speechSynthesis.pause();
      paused = true;
      pause.textContent = "Resume voice";
      setStatus("Narration paused.");
    }
  });

  stop.addEventListener("click", () => {
    stopSpeech();
    autoplay = false;
    pause.disabled = true;
    stop.disabled = true;
    setStatus("Narration stopped. Continue with the chapter controls.");
  });

  links.forEach((link) => link.addEventListener("click", () => {
    goToChapter(Number(link.dataset.demoStep));
  }));

  $("demoPrev")?.addEventListener("click", () => goToChapter(current - 1));
  $("demoNext")?.addEventListener("click", () => {
    if (current === chapters.length - 1) {
      goToChapter(current);
      setStatus("Tour complete. Restart the walkthrough or ask the AI guide.");
    } else {
      goToChapter(current + 1);
    }
  });

  $("demoRestart")?.addEventListener("click", () => {
    goToChapter(0);
    play.textContent = "▶ Start narrated demo";
    document.querySelector(".demo-intro")?.scrollIntoView({ behavior: "smooth" });
  });

  voiceToggle?.addEventListener("change", () => {
    if (!voiceToggle.checked) stopSpeech();
    setStatus(voiceToggle.checked
      ? "Voice narration enabled. Press Start narrated demo."
      : "Voice narration is off. Follow the on-screen speaker notes.");
  });

  const range = $("demoFractionRange");
  range?.addEventListener("input", () => {
    const value = Number(range.value);
    const visual = $("demoFraction");
    if (visual) Array.from(visual.children).forEach((part, index) => part.classList.toggle("on", index < value));
    if ($("demoFractionValue")) $("demoFractionValue").textContent = value + " / 4";
    if ($("demoFractionPercent")) $("demoFractionPercent").textContent = (value * 25) + "% of the whole";
  });

  const askButton = $("demoAskAi");
  const question = $("demoAiQuestion");
  const answer = $("demoAiAnswer");
  const aiStatus = $("demoAiStatus");
  const readButton = $("demoReadAi");

  askButton?.addEventListener("click", async () => {
    const prompt = question?.value.trim() || "";
    if (!prompt) {
      aiStatus.textContent = "Type a question for the AI guide first.";
      return;
    }
    askButton.disabled = true;
    readButton.disabled = true;
    answer.textContent = "";
    aiStatus.textContent = "Connecting to the WORLDSEED AI guide…";
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: prompt,
          pathway: "explorers",
          subject: "general",
          language: "en"
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || ("AI service returned HTTP " + response.status + "."));
      if (!data.answer) throw new Error("The AI service returned an empty answer. Please try again.");
      answer.textContent = data.answer;
      readButton.disabled = !hasSpeech();
      aiStatus.textContent = "AI answer received. " + (hasSpeech() ? "Select Read answer aloud to hear it." : "Speech playback is not available in this browser.");
    } catch (error) {
      aiStatus.textContent = (error.message || "The AI guide could not be reached.") + " The chapter tour remains available.";
    } finally {
      askButton.disabled = false;
    }
  });

  readButton?.addEventListener("click", () => {
    if (!answer?.textContent || !hasSpeech()) {
      aiStatus.textContent = "No answer is ready to read, or device speech is unavailable.";
      return;
    }
    stopSpeech();
    const spokenAnswer = new window.SpeechSynthesisUtterance(answer.textContent);
    spokenAnswer.lang = "en-US";
    spokenAnswer.rate = 0.95;
    spokenAnswer.onerror = () => { aiStatus.textContent = "Device speech playback was blocked. The answer remains visible above."; };
    window.speechSynthesis.speak(spokenAnswer);
    aiStatus.textContent = "Reading the AI guide answer aloud.";
  });

  render();
  setStatus("Guided demo controls loaded. Choose a chapter or start the narrated walkthrough.");
  console.info("WORLDSEED guided demo initialized.");
})();

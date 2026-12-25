export function speakText(text, { enabled = true, rate = 1.05 } = {}) {
  return new Promise((resolve) => {
    if (!enabled || !("speechSynthesis" in window) || !text) {
      resolve();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();
    if (synth.paused) synth.resume();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.volume = 1;

    const voices = synth.getVoices();
    const preferredVoice =
      voices.find((v) => v.name.includes("Microsoft") && v.lang.startsWith("en")) ||
      voices.find((v) => v.localService && v.lang.startsWith("en")) ||
      voices.find((v) => v.lang.startsWith("en"));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        resolve();
      }
    };

    utterance.onend = finish;
    utterance.onerror = finish;

    // Fallback timer in case a browser voice never fires onend
    const maxWaitMs = Math.max(2500, text.length * 85);
    setTimeout(finish, maxWaitMs);

    synth.speak(utterance);
  });
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

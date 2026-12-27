window.__ModuleLoader__.load({
  id: 'dsh-approval-sound',
  factory() {
    let audio = null;

    function getAudio() {
      if (audio !== null) return audio;
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      try {
        audio = new Ctor();
      } catch {
        audio = null;
      }
      return audio;
    }

    function unlockAudio() {
      const context = getAudio();
      if (context === null || context.state === 'running') return;
      context.resume().catch(() => {});
    }

    function playNote(context, frequency, at, duration, peak) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(peak, at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + duration + 0.05);
    }

    function chime() {
      const context = getAudio();
      if (context === null) return;
      const play = () => {
        if (audio !== context || context.state !== 'running') return;
        try {
          const at = context.currentTime + 0.02;
          playNote(context, 880, at, 0.18, 0.2);
          playNote(context, 1318.51, at + 0.12, 0.32, 0.16);
        } catch {}
      };
      if (context.state !== 'running') {
        context.resume().then(play).catch(() => {});
        return;
      }
      play();
    }

    function apply(ctx) {
      ctx.effect(() => {
        const pending = ctx.uiSession.pendingInteractions;
        const seen = new Set();

        // Every pending interaction awaits the user: approvals, questions, plan reviews, and later kinds.
        // The user-questions domain also publishes read-only reviews of settled questions through the
        // same registry; those carry the card's settled answers and are not new requests.
        function pendingIds(snapshot) {
          const ids = new Set();
          snapshot.forEach((item, sessionId) => {
            if (item === null || typeof item !== 'object') return;
            if ((item.kind === 'question' || item.kind === 'plan-review') && item.review !== undefined) return;
            ids.add(JSON.stringify([String(sessionId), String(item.kind), String(item.key)]));
          });
          return ids;
        }

        function remember(ids) {
          ids.forEach((id) => {
            seen.delete(id);
            seen.add(id);
          });
          const active = new Set(ids);
          while (seen.size > 100) {
            const oldest = seen.values().next().value;
            if (active.has(oldest)) break;
            seen.delete(oldest);
          }
        }

        remember(pendingIds(pending.getSnapshot()));

        const unsubscribe = pending.subscribe(() => {
          const current = pendingIds(pending.getSnapshot());
          let added = false;
          current.forEach((id) => {
            if (!seen.has(id)) added = true;
          });
          remember(current);
          if (added) chime();
        });

        window.addEventListener('pointerdown', unlockAudio, true);
        window.addEventListener('keydown', unlockAudio, true);

        return () => {
          unsubscribe();
          window.removeEventListener('pointerdown', unlockAudio, true);
          window.removeEventListener('keydown', unlockAudio, true);
          if (audio !== null) {
            try {
              audio.close().catch(() => {});
            } catch {}
            audio = null;
          }
        };
      }, 'approval-sound: pending-interaction watcher');
    }

    return { inject: ['uiSession'], apply };
  },
});

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Graph = { ctx: AudioContext; master: GainNode };

/**
 * Ambient engine-bay drone synthesised with Web Audio (filtered brown noise +
 * a sub sine), so the page ships without audio assets. It only starts after a
 * click, as browsers require. Swap in an <audio> file here if the brand has one.
 */
export function useAmbientSound() {
  const [isOn, setIsOn] = useState(false);
  const graphRef = useRef<Graph | null>(null);
  const suspendTimer = useRef<number | undefined>(undefined);

  const buildGraph = useCallback((): Graph | null => {
    if (graphRef.current) return graphRef.current;
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    let ctx: AudioContext;
    try {
      ctx = new AudioCtx();
    } catch {
      return null;
    }
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Brown noise: integrated white noise, warm and low.
    const length = ctx.sampleRate * 6;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 240;
    lowpass.Q.value = 0.7;

    // Slow "breathing" of the filter, like an idling engine in a hall.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 90;
    lfo.connect(lfoDepth).connect(lowpass.frequency);

    const sub = ctx.createOscillator();
    sub.type = "sine";
    sub.frequency.value = 43;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.18;

    noise.connect(lowpass).connect(master);
    sub.connect(subGain).connect(master);
    noise.start();
    sub.start();
    lfo.start();

    graphRef.current = { ctx, master };
    return graphRef.current;
  }, []);

  const toggle = useCallback(() => {
    const graph = buildGraph();
    if (!graph) return;
    const { ctx, master } = graph;
    const next = !isOn;
    window.clearTimeout(suspendTimer.current);

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    if (next) {
      // Embedded or sandboxed pages may refuse audio; stay silent rather than throw.
      ctx.resume().catch(() => undefined);
      master.gain.setTargetAtTime(0.32, now, 0.8);
    } else {
      master.gain.setTargetAtTime(0, now, 0.35);
      suspendTimer.current = window.setTimeout(() => ctx.suspend().catch(() => undefined), 2000);
    }
    setIsOn(next);
  }, [buildGraph, isOn]);

  useEffect(
    () => () => {
      window.clearTimeout(suspendTimer.current);
      graphRef.current?.ctx.close().catch(() => undefined);
      graphRef.current = null;
    },
    [],
  );

  return { isOn, toggle };
}

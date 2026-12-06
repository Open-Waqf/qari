/** The browser's "phone call" cleaning: echo cancelling, noise suppression and automatic gain. */
export const CLEANING_OFF = {echoCancellation: false, noiseSuppression: false, autoGainControl: false} as const;

export interface MicInfo {
    /** Rate the microphone runs at (0 when the browser does not say). */
    rate: number;
    /** Cleaning the browser still applies after asking (true = on). Unknown settings count as off. */
    echoCancellation: boolean;
    noiseSuppression: boolean;
    autoGainControl: boolean;
    /** The browser ignored the request made when the microphone opened, and had to be asked again. */
    askedAgain: boolean;
}

type Track = Pick<MediaStreamTrack, 'getSettings' | 'applyConstraints'>;

const cleaningOn = (s: MediaTrackSettings) => !!(s.echoCancellation || s.noiseSuppression || s.autoGainControl);

/**
 * Makes sure the microphone sound is raw. The voiceprints are made from raw sound, and cleaned sound scores about
 * 0.08 lower (measured on 2026-12-06, the step between a name and "Not sure").
 * Firefox with privacy.resistFingerprinting on drops the request made in getUserMedia and turns all cleaning on,
 * but accepts the same request on the open microphone. So: read what was applied, and ask again if needed.
 */
export async function ensureRawMic(track: Track): Promise<MicInfo> {
    let s = track.getSettings();
    const askedAgain = cleaningOn(s);
    if (askedAgain) {
        await track.applyConstraints({...CLEANING_OFF}).catch(() => undefined); // refused: keep what we have
        s = track.getSettings();
    }
    return {
        rate: (s as { sampleRate?: number }).sampleRate ?? 0,
        echoCancellation: !!s.echoCancellation,
        noiseSuppression: !!s.noiseSuppression,
        autoGainControl: !!s.autoGainControl,
        askedAgain,
    };
}

/** True when some cleaning is still on after ensureRawMic: answers may be weaker. */
export const stillCleaned = (m: MicInfo | null) => !!m && (m.echoCancellation || m.noiseSuppression || m.autoGainControl);

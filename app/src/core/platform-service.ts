import {Capacitor} from '@capacitor/core';
import {Haptics, NotificationType} from '@capacitor/haptics';
import {Share} from '@capacitor/share';
import {App} from '@capacitor/app';
import {EVENTS} from './events';

export class PlatformService {
    private static instance: PlatformService;

    public isNative = Capacitor.isNativePlatform();
    public isAndroid = Capacitor.getPlatform() === 'android';
    public isIOS = Capacitor.getPlatform() === 'ios';
    public isWeb = !this.isNative;

    private constructor() {
        this.initializeListeners();
    }

    static getInstance() {
        return this.instance || (this.instance = new PlatformService());
    }

    private backButtonInterceptors: (() => boolean)[] = [];

    public registerBackButton(callback: () => boolean) {
        this.backButtonInterceptors.push(callback);
    }

    private initializeListeners() {
        if (this.isNative) {
            App.addListener('backButton', ({canGoBack}) => {
                // Check if any UI component wants to intercept the back button (e.g., closing a modal)
                for (const interceptor of this.backButtonInterceptors) {
                    if (interceptor()) return; // If it returns true, it handled the action
                }

                if (!canGoBack) App.exitApp();
                else window.history.back();
            });

            App.addListener('appStateChange', ({isActive}) => {
                this.dispatchAppState(isActive);
            });
        } else {
            document.addEventListener('visibilitychange', () => {
                this.dispatchAppState(document.visibilityState === 'visible');
            });
        }
    }

    private dispatchAppState(isActive: boolean) {
        window.dispatchEvent(new CustomEvent(EVENTS.APP_STATE_CHANGE, {
            detail: {isActive}
        }));
    }

    /**
     * Opens the phone's share menu. A browser without one gets the text copied instead.
     * 'cancelled' when the person closed the menu or nothing could be done.
     */
    async share(text: string, url: string): Promise<'shared' | 'copied' | 'cancelled'> {
        try {
            if (this.isNative) {
                await Share.share({text, url});
                return 'shared';
            }
            if (navigator.share) {
                await navigator.share({text, url});
                return 'shared';
            }
            await navigator.clipboard.writeText(`${text} ${url}`);
            return 'copied';
        } catch {
            return 'cancelled';
        }
    }

    async hapticSuccess() {
        try {
            await Haptics.notification({type: NotificationType.Success});
        } catch {
            if (navigator.vibrate) navigator.vibrate(50);
        }
    }
}

export const platform = PlatformService.getInstance();
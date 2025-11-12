interface KeyMappings {
    [key: string]: string;
}

interface KeyCodes {
    [key: string]: string;
}

interface KeyCodeNumbers {
    [key: string]: number;
}

// TODO: allow middle click to control rotation and pitch
class MapsWASD {
    private keyMappings: KeyMappings;

    constructor() {
        this.keyMappings = {
            w: 'ArrowUp',
            a: 'ArrowLeft',
            s: 'ArrowDown',
            d: 'ArrowRight',
        };
        this.init();
    }

    private init(): void {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () =>
                this.setupKeyListeners(),
            );
        } else {
            this.setupKeyListeners();
        }
    }

    private setupKeyListeners(): void {
        document.addEventListener(
            'keydown',
            (event: KeyboardEvent) => {
                this.handleKeyDown(event);
            },
            true,
        );

        document.addEventListener(
            'keyup',
            (event: KeyboardEvent) => {
                this.handleKeyUp(event);
            },
            true,
        );

        console.log('Maps WASD: Keyboard listeners ready');
    }

    private handleKeyDown(event: KeyboardEvent): void {
        const key = event.key.toLowerCase();

        if (!this.keyMappings[key]) {
            return;
        }

        const target = event.target as Element;
        if (this.isInputElementOrStreetviewFocused(target)) {
            return;
        }
        const mapContainer = this.findMapContainer();
        if (!mapContainer) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();
        this.simulateArrowKey(mapContainer, this.keyMappings[key], 'keydown');
    }

    private handleKeyUp(event: KeyboardEvent): void {
        const key = event.key.toLowerCase();

        if (!this.keyMappings[key]) {
            return;
        }

        const target = event.target as Element;
        if (this.isInputElementOrStreetviewFocused(target)) {
            return;
        }

        const mapContainer = this.findMapContainer();
        if (!mapContainer) {
            return;
        }
        event.preventDefault();
        event.stopPropagation();
        this.simulateArrowKey(mapContainer, this.keyMappings[key], 'keyup');
    }

    private isInputElementOrStreetviewFocused(element: Element): boolean {
        const inputTypes = ['INPUT', 'TEXTAREA', 'SELECT'];
        const isStreetViewFocused =
            document.activeElement?.closest('[aria-label="Street View"]') !== null;
        return (
            inputTypes.indexOf(element.tagName) !== -1 ||
            (element as HTMLElement).contentEditable === 'true' ||
            (element as any).isContentEditable ||
            isStreetViewFocused
        );
    }

    private simulateArrowKey(
        mapContainer: Element,
        arrowKey: string,
        eventType: 'keydown' | 'keyup',
    ): void {
        const keyEvent = new KeyboardEvent(eventType, {
            key: arrowKey,
            code: this.getKeyCode(arrowKey),
            keyCode: this.getKeyCodeNumber(arrowKey),
            which: this.getKeyCodeNumber(arrowKey),
            bubbles: true,
            cancelable: true,
        });

        mapContainer.dispatchEvent(keyEvent);
    }

    private findMapContainer(): Element | null {
        const selectors = [
            // Regular map canvas
            '#scene canvas',
            // Minimap during streetview
            '#minimap div[aria-label="Interactive map"]',
        ];

        for (const selector of selectors) {
            const element = document.querySelector(selector);
            // If the parent element of the canvas has aria-label="Street View" then skip for targeting
            if (
                element &&
                element.parentElement?.getAttribute('aria-label') !== 'Street View'
            ) {
                return element;
            }
        }

        return null;
    }

    private getKeyCode(arrowKey: string): string {
        const codes: KeyCodes = {
            ArrowUp: 'ArrowUp',
            ArrowDown: 'ArrowDown',
            ArrowLeft: 'ArrowLeft',
            ArrowRight: 'ArrowRight',
        };
        return codes[arrowKey] || arrowKey;
    }

    private getKeyCodeNumber(arrowKey: string): number {
        const codes: KeyCodeNumbers = {
            ArrowUp: 38,
            ArrowDown: 40,
            ArrowLeft: 37,
            ArrowRight: 39,
        };
        return codes[arrowKey] || 0;
    }
}

const url = window.location.toString();
if (url.indexOf('google') !== -1 && url.indexOf('maps') !== -1) {
    new MapsWASD();
}

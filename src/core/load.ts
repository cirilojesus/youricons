/** Descarga algo. Si falla, lo intenta otra vez al volver la conexión o tras una espera cada vez más larga. */
export const load = <T>(download: () => Promise<T>, onFail?: () => void, wait = 2000): Promise<T> =>
    download().catch(() => {
        onFail?.();
        return new Promise((retry) => {
            addEventListener("online", retry, { once: true });
            setTimeout(retry, wait);
        }).then(() => load(download, onFail, wait * 2));
    });

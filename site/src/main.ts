import { loadCommunity } from "./catalog.ts";
import { isEnabled } from "./community.ts";
import { setupFeedback } from "./feedback.ts";
import { refreshGallery, setupGallery } from "./gallery.ts";
import { setupLanding } from "./landing.ts";
import { setupUpload } from "./upload.ts";

setupGallery();
setupLanding();
setupUpload();
setupFeedback();

// Sin conexión con Firebase, la galería sigue con los iconos de la librería
if (isEnabled) {
    loadCommunity().then(refreshGallery, (error) => console.warn("Iconos de la comunidad:", error));
}

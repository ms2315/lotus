/** For lettering painted on canvases. Wait for loadLettering() before painting. */
export const LETTERING = '"Cinzel Decorative", Georgia, serif';
export const loadLettering = () => document.fonts.load(`700 64px ${LETTERING}`).catch(() => {});

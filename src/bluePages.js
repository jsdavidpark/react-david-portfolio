// Pages with a blue background. The header and the curtain match their colours to it.
const bluePages = ["/", "/contact"];

export const isBluePage = (path) => bluePages.includes(path);

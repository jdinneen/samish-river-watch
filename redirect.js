/* The first Samish River Watch page is retired. Send the visitor to the current page without leaving a back-button trap. */
try {
  window.location.replace(new URL('./preview/', window.location.href).href);
} catch {
  // The meta refresh and the visible link on the page still work.
}

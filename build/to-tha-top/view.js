/******/ (() => { // webpackBootstrap
/*!********************************!*\
  !*** ./src/to-tha-top/view.js ***!
  \********************************/
/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

document.addEventListener('DOMContentLoaded', function () {
  const toTopButton = document.querySelector('.rlussier-to-tha-top-div');
  const toTopContainer = document.querySelector('.wp-block-rlussier-to-tha-top');
  if (!toTopButton || !toTopContainer) {
    console.log('Button elements not found'); // Add debugging
    return;
  }

  // Don't add hidden class here since it's already in the HTML
  // toTopContainer.classList.add('hidden');

  // Show/hide button based on scroll position
  window.addEventListener('scroll', function () {
    console.log('Scroll position:', window.pageYOffset); // Add debugging
    if (window.pageYOffset > 300) {
      toTopContainer.classList.remove('hidden');
      toTopContainer.classList.add('visible');
      console.log('Should be visible now'); // Add debugging
    } else {
      toTopContainer.classList.remove('visible');
      toTopContainer.classList.add('hidden');
      console.log('Should be hidden now'); // Add debugging
    }
  });

  // Scroll to top when button is clicked
  toTopButton.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map
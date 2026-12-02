/**
 * Landing configuration.
 *
 * APP_URL: address of the deployed web application. While it is empty, the
 * login and sign-up buttons scroll to the plans section.
 *
 * VIDEOS: links of the "About the product" and "About the team" videos.
 * Paste the YouTube link as it is (https://www.youtube.com/watch?v=..., https://youtu.be/...)
 * or any embed link. While a link is empty, the section shows a "coming soon" placeholder.
 */
window.PETCARE_CONFIG = {
    APP_URL: 'https://petcarehub-web-application.pages.dev',
    ROUTES: {
        'login': '/sign-in',
        'register': '/sign-up'
    },
    VIDEOS: {
        product: 'https://www.youtube.com/watch?v=EGb6ziDJrpw',
        team: 'https://www.youtube.com/watch?v=F4tU8R-ClHA'
    },
    DEFAULT_LANG: 'es',
    SUPPORTED_LANGS: ['es', 'en']
};

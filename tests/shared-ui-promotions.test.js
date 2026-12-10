const assert = require('node:assert/strict');
const test = require('node:test');
const {
    stripPromotionalCss,
    stripPromotionalJavascript
} = require('../scripts/strip-shared-ui-promotions');

test('removes promotional selectors while preserving other selectors in a group', () => {
    const source = `
        .sui-notice-purple .sui-notice-content,
        .sui-notice-upsell .sui-notice-content { color: purple; }
        .pstoolkit-admin-page #pstoolkit-dashboard-widget-upsell .sui-icon-check:before { color: purple; }
        @media (max-width: 600px) {
            .sui-upgrade-page-header__image { display: none; }
        }
    `;
    const result = stripPromotionalCss(source);

    assert.match(result, /\.sui-notice-purple \.sui-notice-content/);
    assert.doesNotMatch(result, /sui-notice-upsell|sui-upgrade-page|pstoolkit-dashboard-widget-upsell/);
    assert.doesNotMatch(result, /@media/);
});

test('removes upsell notice support and the remote review widget', () => {
    const source = `
        utils.allowedNotices = ['info', 'upsell', 'purple'];
        (function($) {
            var endpoint = 'https://api.reviews.co.uk/merchant/reviews?store=psource-org';
            $('.sui-2-9-6 .sui-reviews').each(function() {});
        })(jQuery);
    `;
    const result = stripPromotionalJavascript(source);

    assert.match(result, /utils\.allowedNotices = \['info', 'purple'\]/);
    assert.doesNotMatch(result, /upsell|reviews\.co\.uk|sui-reviews/);
});

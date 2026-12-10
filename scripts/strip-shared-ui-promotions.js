const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');

const pluginRoot = path.resolve(__dirname, '..');
const cssFiles = [
    'assets/css/shared-ui.min.css',
    'assets/css/pstoolkit-admin.min.css',
    'assets/css/admin/dashboard.css',
    'assets/css/admin/sui.css'
];
const promotionalSelector = /sui-cross-|sui-upgrade-page|sui-upsell|sui-button-upsell|sui-notice-upsell|sui-tag-(?:upgrade|upsell)|sui-reviews|pstoolkit-dashboard-widget-upsell|pstoolkit_u_logo/i;
const promotionalComment = /cross[- ]sell|upgrade[- ]page|upsell|sui-reviews/i;
const reviewWidget = /\(function\(\$\)\s*\{\s*var endpoint\s*=\s*['"]https:\/\/api\.reviews\.co\.uk\/merchant\/reviews\?store=psource-org['"];[\s\S]*?\}\)\(jQuery\);\s*/g;
const upsellNoticeType = /(utils\.allowedNotices\s*=\s*\[[^\]]*?)(?:,\s*(['"])upsell\2|(['"])upsell\3,\s*)/g;

function splitSelectorList(selector) {
    const selectors = [];
    let start = 0;
    let parentheses = 0;
    let brackets = 0;
    let quote = '';
    let escaped = false;

    for (let index = 0; index < selector.length; index += 1) {
        const character = selector[index];

        if (escaped) {
            escaped = false;
            continue;
        }

        if (character === '\\') {
            escaped = true;
            continue;
        }

        if (quote) {
            if (character === quote) {
                quote = '';
            }
            continue;
        }

        if (character === '"' || character === "'") {
            quote = character;
        } else if (character === '(') {
            parentheses += 1;
        } else if (character === ')') {
            parentheses -= 1;
        } else if (character === '[') {
            brackets += 1;
        } else if (character === ']') {
            brackets -= 1;
        } else if (character === ',' && parentheses === 0 && brackets === 0) {
            selectors.push(selector.slice(start, index).trim());
            start = index + 1;
        }
    }

    selectors.push(selector.slice(start).trim());
    return selectors;
}

function pruneEmptyAtRules(node) {
    if (!node.nodes) {
        return;
    }

    for (const child of [...node.nodes]) {
        pruneEmptyAtRules(child);
        if (child.type === 'atrule' && child.nodes && child.nodes.every((nested) => nested.type === 'comment')) {
            child.remove();
        }
    }
}

function stripPromotionalCss(css) {
    const root = postcss.parse(css);

    root.walkRules((rule) => {
        const selectors = splitSelectorList(rule.selector);
        const retained = selectors.filter((selector) => !promotionalSelector.test(selector));

        if (retained.length === 0) {
            rule.remove();
        } else if (retained.length !== selectors.length) {
            rule.selector = retained.join(', ');
        }
    });

    root.walkAtRules((rule) => {
        if (promotionalSelector.test(`${rule.name} ${rule.params}`)) {
            rule.remove();
        }
    });

    root.walkComments((comment) => {
        if (promotionalComment.test(comment.text)) {
            comment.remove();
        }
    });

    pruneEmptyAtRules(root);

    root.walkRules((rule) => {
        if (promotionalSelector.test(rule.selector)) {
            throw new Error(`Promotional selector was not removed: ${rule.selector}`);
        }
    });

    return root.toString().replace(/[ \t]+(?=\r?$)/gm, '');
}

function stripPromotionalJavascript(source) {
    const result = source
        .replace(upsellNoticeType, '$1')
        .replace(reviewWidget, '');

    if (/utils\.allowedNotices\s*=\s*\[[^\]]*['"]upsell['"]/.test(result)) {
        throw new Error('Upsell notices are still allowed in Shared UI.');
    }
    if (/reviews\.co\.uk|sui-reviews/i.test(result)) {
        throw new Error('The review widget is still present in Shared UI.');
    }

    return result;
}

function run() {
    for (const file of cssFiles) {
        const filePath = path.join(pluginRoot, file);
        const css = fs.readFileSync(filePath, 'utf8');
        fs.writeFileSync(filePath, stripPromotionalCss(css));
    }

    const sharedUiPath = path.join(pluginRoot, 'assets/js/shared-ui.js');
    const sharedUi = stripPromotionalJavascript(fs.readFileSync(sharedUiPath, 'utf8'));
    fs.writeFileSync(sharedUiPath, sharedUi);

    const minifier = require('uglify-js');
    const result = minifier.minify(sharedUi);
    if (result.error) {
        throw result.error;
    }
    fs.writeFileSync(path.join(pluginRoot, 'assets/js/shared-ui.min.js'), `${result.code}\n`);
}

if (require.main === module) {
    run();
}

module.exports = {
    stripPromotionalCss,
    stripPromotionalJavascript
};

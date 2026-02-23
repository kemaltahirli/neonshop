const fs = require('fs');
const path = 'script.js';

try {
    let content = fs.readFileSync(path, 'utf8');

    // Update timeout duration
    // Look for }, 4000); // 4s match...
    // Be flexible with spaces
    const pattern = /\}\s*,\s*4000\);\s*\/\/\s*4s\s*matches\s*CSS\s*transition/;
    const replacement = '}, 5000); // 5s matches CSS transition';

    if (pattern.test(content)) {
        let newContent = content.replace(pattern, replacement);
        fs.writeFileSync(path, newContent, 'utf8');
        console.log("Updated timeout duration.");
    } else {
        console.log("Could not find timeout pattern.");
        // Try simplified match
        const simplePattern = /4000\);\s*\/\/\s*4s/;
        if (simplePattern.test(content)) {
            let newContent = content.replace(simplePattern, '5000); // 5s');
            fs.writeFileSync(path, newContent, 'utf8');
            console.log("Updated timeout (simple match).");
        } else {
            // Maybe it's just 4000 without comment if comments were stripped? No, I saw comments.
            console.log("Failed to match timeout.");
        }
    }

} catch (e) {
    console.error(e);
}

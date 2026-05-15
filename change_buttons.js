const fs = require('fs');

function replaceInFile(file, replacements) {
  let content = fs.readFileSync(file, 'utf8');
  for (let r of replacements) {
    // If r[0] is regex, use directly, otherwise replace globally
    content = content.replace(r[0], r[1]);
  }
  fs.writeFileSync(file, content);
}

// 1. Navbar
replaceInFile('components/Navbar.tsx', [
  [/bg-green-500 hover:bg-green-600/g, 'bg-blue-600 hover:bg-blue-700'],
  [/>\+1 866 254 1870/g, '>Call us']
]);

// 2. Layout (Sticky floating contact)
replaceInFile('app/layout.tsx', [
  [/bg-green-500/g, 'bg-blue-600'],
  [/>\+1 866 254 1870/g, '>Call us']
]);

// 3. Landing page
replaceInFile('app/page.tsx', [
  [/>\s*\+1 866 254 1870\s*</g, '>Call us<']
]);

// 4. Compare page
replaceInFile('app/compare/page.tsx', [
  [/>\s*\+1 866 254 1870\s*</g, '>Call to order<']
]);

// 5. Plans page
replaceInFile('app/plans/page.tsx', [
  [/>\s*\+1 866 254 1870\s*</g, '>Call to order<']
]);

// 6. Provider Detail page
replaceInFile('app/providers/[slug]/ProviderDetailClient.tsx', [
  [/>\s*\+1 866 254 1870\s*</g, '>Call to order<']
]);

console.log('Done');

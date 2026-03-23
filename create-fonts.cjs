const fs = require('fs');

// Read existing fonts
const cleanPrint = JSON.parse(fs.readFileSync('public/fonts/clean-print.json', 'utf8'));
const casualScript = JSON.parse(fs.readFileSync('public/fonts/casual-script.json', 'utf8'));

// Create Bold Notes - heavier weight version of clean print
const boldNotes = JSON.parse(JSON.stringify(cleanPrint));
boldNotes.id = 'bold-notes';
boldNotes.name = 'Bold Notes';
boldNotes.description = 'Bold, confident handwriting with heavier strokes';
boldNotes.version = '1.0.0';

// Increase weight for all variants
Object.keys(boldNotes.characters).forEach(char => {
  boldNotes.characters[char].variants = boldNotes.characters[char].variants.map(v => ({
    ...v,
    weight: v.weight * 1.3 // Make 30% bolder
  }));
});

// Create Tiny Neat - compact version of clean print  
const tinyNeat = JSON.parse(JSON.stringify(cleanPrint));
tinyNeat.id = 'tiny-neat';
tinyNeat.name = 'Tiny Neat';
tinyNeat.description = 'Small, precise, neat handwriting';
tinyNeat.version = '1.0.0';
tinyNeat.metrics = {
  ...tinyNeat.metrics,
  ascender: 700,
  xHeight: 420,
  capHeight: 630,
  defaultWidth: 420
};

// Reduce weight and size for neater appearance
Object.keys(tinyNeat.characters).forEach(char => {
  tinyNeat.characters[char].variants = tinyNeat.characters[char].variants.map(v => ({
    ...v,
    weight: v.weight * 0.85, // Make 15% lighter
    width: Math.round(v.width * 0.9), // Make 10% narrower
    height: Math.round(v.height * 0.9)
  }));
});

// Save new fonts
fs.writeFileSync('public/fonts/bold-notes.json', JSON.stringify(boldNotes, null, 2));
fs.writeFileSync('public/fonts/tiny-neat.json', JSON.stringify(tinyNeat, null, 2));

console.log('✅ Created bold-notes.json');
console.log('✅ Created tiny-neat.json');
console.log('📊 Font stats:');
console.log(`   Bold Notes: ${Object.keys(boldNotes.characters).length} characters`);
console.log(`   Tiny Neat: ${Object.keys(tinyNeat.characters).length} characters`);

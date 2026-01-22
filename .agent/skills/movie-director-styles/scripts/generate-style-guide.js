#!/usr/bin/env node

/**
 * Generate Style Guide
 * Creates a visual style guide for a specific director
 */

const fs = require('fs');
const path = require('path');

const DIRECTOR_STYLES = {
  'wes-anderson': {
    name: 'Wes Anderson',
    colors: ['#F5E6D3', '#FFB6C1', '#87CEEB', '#98D8C8', '#FFD700'],
    technique: 'Symmetry',
    bestFor: 'Comedy, Whimsy'
  },
  'christopher-nolan': {
    name: 'Christopher Nolan',
    colors: ['#1a1a1a', '#2d3436', '#636e72', '#b2bec3', '#dfe6e9'],
    technique: 'Time Bending',
    bestFor: 'Sci-Fi, Thriller'
  },
  'denis-villeneuve': {
    name: 'Denis Villeneuve',
    colors: ['#8B7355', '#A0826D', '#6B7280', '#374151', '#1F2937'],
    technique: 'Epic Scale',
    bestFor: 'Drama, Fantasy'
  },
  'quentin-tarantino': {
    name: 'Quentin Tarantino',
    colors: ['#FF0000', '#FFD700', '#00FF00', '#0000FF', '#FF1493'],
    technique: 'Dynamic Shots',
    bestFor: 'Action, Crime'
  },
  'hayao-miyazaki': {
    name: 'Hayao Miyazaki',
    colors: ['#87CEEB', '#98FB98', '#FFD700', '#FFB6C1', '#DDA0DD'],
    technique: 'Fluid Motion',
    bestFor: 'Animation, Fantasy'
  },
  'stanley-kubrick': {
    name: 'Stanley Kubrick',
    colors: ['#F5F5F5', '#D3D3D3', '#A9A9A9', '#696969', '#2F4F4F'],
    technique: 'One-Point Perspective',
    bestFor: 'Horror, Sci-Fi'
  }
};

function generateStyleGuide(director) {
  const style = DIRECTOR_STYLES[director];

  if (!style) {
    console.log(`❌ Unknown director: ${director}`);
    console.log('\nAvailable directors:');
    Object.keys(DIRECTOR_STYLES).forEach(d => {
      console.log(`  - ${d}: ${DIRECTOR_STYLES[d].name}`);
    });
    process.exit(1);
  }

  console.log(`\n🎨 Style Guide for ${style.name}\n${'='.repeat(40)}\n`);
  console.log(`Technique: ${style.technique}`);
  console.log(`Best For: ${style.bestFor}\n`);
  console.log('Color Palette:\n');

  style.colors.forEach((color, i) => {
    console.log(`  ${i + 1}. ${color}`);
    console.log(`     ${' '.repeat(6)}████████  ${color}`);
  });

  console.log(`\n${'='.repeat(40)}\n`);
  console.log('Usage in Remotion:\n');
  console.log('```typescript');
  console.log('const StyleComponent = ({ frame }) => {');
  console.log('  return (');
  console.log('    <div style={{');
  console.log(`      backgroundColor: '${style.colors[0]}',`);
  console.log('      // Add animation here');
  console.log('    }}>');
  console.log('      {/* Content */}');
  console.log('    </div>');
  console.log('  );');
  console.log('};');
  console.log('```\n');

  // Generate CSS file
  const cssContent = `/* ${style.name} Color Palette */
:root {
${style.colors.map((color, i) => `  --director-${director}-${i + 1}: ${color};`).join('\n')}
}

.director-${director} {
  background-color: var(--director-${director}-1);
  color: var(--director-${director}-2);
}

.director-${director}-accent {
  color: var(--director-${director}-3);
}

.director-${director}-highlight {
  border-color: var(--director-${director}-4);
  box-shadow: 0 0 20px var(--director-${director}-5);
}
`;

  const outputPath = path.join(process.cwd(), `${director}-style.css`);
  fs.writeFileSync(outputPath, cssContent);
  console.log(`✅ Style guide saved to ${outputPath}\n`);
}

if (require.main === module) {
  const director = process.argv[2];
  if (!director) {
    console.log('Usage: node generate-style-guide.js <director>\n');
    console.log('Available directors:');
    Object.keys(DIRECTOR_STYLES).forEach(d => {
      console.log(`  - ${d}`);
    });
    process.exit(1);
  }
  generateStyleGuide(director);
}

module.exports = { DIRECTOR_STYLES, generateStyleGuide };

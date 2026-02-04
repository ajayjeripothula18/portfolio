const fs = require('fs');
const path = require('path');

const projectsDir = path.join(__dirname, '..', 'public', 'projects');

// Ensure directory exists
if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true });
}

const backgrounds = {
    'hypermiles.png': '#3B82F6', // Blue
    'happytrails.png': '#10B981', // Green
    'banking.png': '#6366F1', // Indigo
    'chatbot.png': '#8B5CF6', // Purple
    'placeholder.svg': '#64748B', // Slate
};

const createSVG = (filename, color, text) => {
    const svgContent = `
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="${color}"/>
    <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="40" fill="white" text-anchor="middle" dy=".3em">${text}</text>
</svg>`;

    // For .png files, we still save as SVG content but user asked for placeholders. 
    // Since Next.js Image component handles SVGs fine, we can just save them as proper SVGs 
    // BUT the data references .png. To be safe/simple without canvas dependencies, 
    // I'll create them as .svg and update the data reference OR just save SVG content with .png extension (not ideal) 
    // OR best: Just create .svg files and update projects.ts to point to .svg. 
    // Let's create .svg files and update references.

    fs.writeFileSync(path.join(projectsDir, filename.replace('.png', '.svg')), svgContent);
    console.log(`Created ${filename.replace('.png', '.svg')}`);
};

Object.entries(backgrounds).forEach(([filename, color]) => {
    const text = filename.split('.')[0].toUpperCase();
    createSVG(filename, color, text);
});

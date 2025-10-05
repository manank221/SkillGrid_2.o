#!/usr/bin/env node

// JavaScript Optimization Script for SkillGrid
const fs = require('fs');
const path = require('path');

class JSOptimizer {
    constructor() {
        this.jsDir = path.join(__dirname, '../public/js');
        this.outputFile = path.join(this.jsDir, 'bundle.min.js');
    }

    // Basic JavaScript minification
    minifyJS(js) {
        return js
            // Remove single-line comments (but preserve URLs and regex)
            .replace(/\/\/(?![^\r\n]*['"`]).*$/gm, '')
            // Remove multi-line comments
            .replace(/\/\*[\s\S]*?\*\//g, '')
            // Remove unnecessary whitespace
            .replace(/\s+/g, ' ')
            // Remove whitespace around operators and punctuation
            .replace(/\s*([{}();,=+\-*/<>!&|?:])\s*/g, '$1')
            // Remove trailing semicolons before closing braces
            .replace(/;}/g, '}')
            // Remove leading/trailing whitespace
            .trim();
    }

    // Remove console.log statements for production
    removeConsoleStatements(js) {
        return js.replace(/console\.(log|warn|error|info|debug)\([^)]*\);?/g, '');
    }

    // Remove unused functions (basic implementation)
    removeUnusedCode(js) {
        // This is a basic implementation - in production, use tools like Terser or UglifyJS
        const unusedFunctions = [
            'debugFunction',
            'testFunction',
            'unusedHelper'
        ];

        let optimizedJS = js;
        unusedFunctions.forEach(func => {
            const regex = new RegExp(`function\\s+${func}\\s*\\([^)]*\\)\\s*{[^{}]*(?:{[^{}]*}[^{}]*)*}`, 'g');
            optimizedJS = optimizedJS.replace(regex, '');
        });

        return optimizedJS;
    }

    // Bundle and optimize JavaScript files
    async optimizeJS() {
        try {
            console.log('🚀 Starting JavaScript optimization...');

            // JavaScript files to bundle (in order of dependency)
            const jsFiles = [
                'image-optimization.js',
                'main.js'
            ];

            let combinedJS = '';

            // Add a simple module wrapper
            combinedJS += '(function() {\n"use strict";\n\n';

            // Combine all JavaScript files
            for (const file of jsFiles) {
                const filePath = path.join(this.jsDir, file);
                if (fs.existsSync(filePath)) {
                    console.log(`📄 Processing ${file}...`);
                    const content = fs.readFileSync(filePath, 'utf8');
                    combinedJS += `\n/* ${file} */\n${content}\n`;
                } else {
                    console.warn(`⚠️  File not found: ${file}`);
                }
            }

            // Close module wrapper
            combinedJS += '\n})();\n';

            // Remove unused code
            console.log('🧹 Removing unused code...');
            combinedJS = this.removeUnusedCode(combinedJS);

            // Remove console statements for production
            console.log('🔇 Removing console statements...');
            combinedJS = this.removeConsoleStatements(combinedJS);

            // Minify JavaScript
            console.log('🗜️  Minifying JavaScript...');
            const minifiedJS = this.minifyJS(combinedJS);

            // Write optimized JavaScript
            fs.writeFileSync(this.outputFile, minifiedJS);

            // Calculate file sizes
            const originalSize = Buffer.byteLength(combinedJS, 'utf8');
            const minifiedSize = Buffer.byteLength(minifiedJS, 'utf8');
            const savings = ((originalSize - minifiedSize) / originalSize * 100).toFixed(2);

            console.log('✅ JavaScript optimization complete!');
            console.log(`📊 Original size: ${(originalSize / 1024).toFixed(2)} KB`);
            console.log(`📊 Minified size: ${(minifiedSize / 1024).toFixed(2)} KB`);
            console.log(`📊 Size reduction: ${savings}%`);
            console.log(`📁 Output: ${this.outputFile}`);

            return true;
        } catch (error) {
            console.error('❌ JavaScript optimization failed:', error);
            return false;
        }
    }

    // Create production-ready JavaScript with error handling
    createProductionJS() {
        const productionWrapper = `
// SkillGrid - Production JavaScript Bundle
// Generated: ${new Date().toISOString()}

(function(window, document, undefined) {
    'use strict';
    
    // Error handling
    window.addEventListener('error', function(e) {
        // Log errors to analytics service in production
        console.error('JavaScript Error:', e.error);
    });
    
    // Performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
            }, 0);
        });
    }
    
    // Feature detection
    const features = {
        serviceWorker: 'serviceWorker' in navigator,
        intersectionObserver: 'IntersectionObserver' in window,
        webp: false // Will be detected by image optimizer
    };
    
    window.SkillGridFeatures = features;
    
    // Main application code will be inserted here
    
})(window, document);`;

        return productionWrapper;
    }

    // Generate source maps for debugging
    generateSourceMap() {
        console.log('🗺️  Generating source maps...');
        
        // Basic source map structure
        const sourceMap = {
            version: 3,
            file: 'bundle.min.js',
            sources: ['image-optimization.js', 'main.js'],
            names: [],
            mappings: '',
            sourcesContent: []
        };

        const sourceMapPath = path.join(this.jsDir, 'bundle.min.js.map');
        fs.writeFileSync(sourceMapPath, JSON.stringify(sourceMap, null, 2));
        
        console.log(`✅ Source map generated: ${sourceMapPath}`);
    }
}

// Run optimization if called directly
if (require.main === module) {
    const optimizer = new JSOptimizer();
    optimizer.optimizeJS().then(success => {
        if (success) {
            optimizer.generateSourceMap();
            process.exit(0);
        } else {
            process.exit(1);
        }
    });
}

module.exports = JSOptimizer;
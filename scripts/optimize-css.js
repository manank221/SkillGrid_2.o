#!/usr/bin/env node

// CSS Optimization Script for SkillGrid
const fs = require('fs');
const path = require('path');

class CSSOptimizer {
    constructor() {
        this.cssDir = path.join(__dirname, '../public/css');
        this.outputFile = path.join(this.cssDir, 'style-optimized.min.css');
    }

    // Minify CSS by removing unnecessary whitespace and comments
    minifyCSS(css) {
        return css
            // Remove comments
            .replace(/\/\*[\s\S]*?\*\//g, '')
            // Remove unnecessary whitespace
            .replace(/\s+/g, ' ')
            // Remove whitespace around specific characters
            .replace(/\s*([{}:;,>+~])\s*/g, '$1')
            // Remove trailing semicolons before closing braces
            .replace(/;}/g, '}')
            // Remove leading/trailing whitespace
            .trim();
    }

    // Remove unused CSS rules (basic implementation)
    removeUnusedCSS(css) {
        // This is a basic implementation - in production, use tools like PurgeCSS
        const unusedSelectors = [
            // Add selectors that are definitely not used
            '.unused-class',
            '#unused-id'
        ];

        let optimizedCSS = css;
        unusedSelectors.forEach(selector => {
            const regex = new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*{[^}]*}`, 'g');
            optimizedCSS = optimizedCSS.replace(regex, '');
        });

        return optimizedCSS;
    }

    // Combine and optimize CSS files
    async optimizeCSS() {
        try {
            console.log('🚀 Starting CSS optimization...');

            // Read all CSS files
            const cssFiles = [
                'base.css',
                'components.css', 
                'layout.css',
                'animations.css'
            ];

            let combinedCSS = '';

            // Combine all CSS files
            for (const file of cssFiles) {
                const filePath = path.join(this.cssDir, file);
                if (fs.existsSync(filePath)) {
                    console.log(`📄 Processing ${file}...`);
                    const content = fs.readFileSync(filePath, 'utf8');
                    combinedCSS += `\n/* ${file} */\n${content}\n`;
                } else {
                    console.warn(`⚠️  File not found: ${file}`);
                }
            }

            // Add additional styles from style-optimized.css (non-import parts)
            const styleOptimizedPath = path.join(this.cssDir, 'style-optimized.css');
            if (fs.existsSync(styleOptimizedPath)) {
                const styleOptimized = fs.readFileSync(styleOptimizedPath, 'utf8');
                // Extract only the non-import CSS rules
                const nonImportCSS = styleOptimized.replace(/@import[^;]+;/g, '').trim();
                if (nonImportCSS) {
                    combinedCSS += `\n/* Additional Styles */\n${nonImportCSS}\n`;
                }
            }

            // Remove unused CSS
            console.log('🧹 Removing unused CSS...');
            combinedCSS = this.removeUnusedCSS(combinedCSS);

            // Minify CSS
            console.log('🗜️  Minifying CSS...');
            const minifiedCSS = this.minifyCSS(combinedCSS);

            // Write optimized CSS
            fs.writeFileSync(this.outputFile, minifiedCSS);

            // Calculate file sizes
            const originalSize = Buffer.byteLength(combinedCSS, 'utf8');
            const minifiedSize = Buffer.byteLength(minifiedCSS, 'utf8');
            const savings = ((originalSize - minifiedSize) / originalSize * 100).toFixed(2);

            console.log('✅ CSS optimization complete!');
            console.log(`📊 Original size: ${(originalSize / 1024).toFixed(2)} KB`);
            console.log(`📊 Minified size: ${(minifiedSize / 1024).toFixed(2)} KB`);
            console.log(`📊 Size reduction: ${savings}%`);
            console.log(`📁 Output: ${this.outputFile}`);

            return true;
        } catch (error) {
            console.error('❌ CSS optimization failed:', error);
            return false;
        }
    }

    // Generate critical CSS for above-the-fold content
    generateCriticalCSS() {
        console.log('🎯 Generating critical CSS...');
        
        const criticalSelectors = [
            // CSS variables
            ':root',
            // Basic elements
            '*', 'body', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a',
            // Layout
            '.container', '.row', '.col-*',
            // Navigation
            '.custom-navbar', '.navbar-section', '.navbar-logo', '.navbar-link', '.navbar-btn',
            // Hero section
            '.hero-section', '.hero-glass-card', '.hero-main-row', '.hero-main-content',
            // Buttons
            '.btn', '.btn-primary', '.btn-outline', '.btn-lg',
            // Utilities
            '.text-center', '.mb-*', '.mt-*', '.p-*'
        ];

        // This is a simplified version - in production, use tools like Critical or Penthouse
        const criticalCSS = `/* Critical CSS - Generated automatically */\n/* Add critical styles here */`;
        
        const criticalPath = path.join(this.cssDir, 'critical-generated.css');
        fs.writeFileSync(criticalPath, criticalCSS);
        
        console.log(`✅ Critical CSS generated: ${criticalPath}`);
    }
}

// Run optimization if called directly
if (require.main === module) {
    const optimizer = new CSSOptimizer();
    optimizer.optimizeCSS().then(success => {
        if (success) {
            optimizer.generateCriticalCSS();
            process.exit(0);
        } else {
            process.exit(1);
        }
    });
}

module.exports = CSSOptimizer;
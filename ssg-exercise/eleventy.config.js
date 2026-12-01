module.exports = function(eleventyConfig) {
    // Assets are shared with the hand-written site at the repo root so the two never drift apart
    eleventyConfig.addPassthroughCopy({ '../css/portfolio.css': 'portfolio.css' });
    eleventyConfig.addPassthroughCopy({ '../js/*.js': '.' });
    eleventyConfig.addPassthroughCopy({ '../sources': 'sources' });

    eleventyConfig.addWatchTarget('../css/');
    eleventyConfig.addWatchTarget('../js/');

    return {
        dir: {
            input: 'src',
            output: '_site'
        }
    };
};

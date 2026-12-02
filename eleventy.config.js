module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy('src/css');
    eleventyConfig.addPassthroughCopy('src/js');
    eleventyConfig.addPassthroughCopy('src/sources');

    return {
        dir: {
            input: 'src',
            output: '_site'
        }
    };
};

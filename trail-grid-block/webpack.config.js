const defaultConfig = require("@wordpress/scripts/config/webpack.config");

// defaultConfig exports an array [scriptConfig, moduleConfig] when
// WP_EXPERIMENTAL_MODULES is set, otherwise just scriptConfig.
module.exports = Array.isArray(defaultConfig) ? defaultConfig : [defaultConfig];

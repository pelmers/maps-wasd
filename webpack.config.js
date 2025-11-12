const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
    entry: {
        maps: './src/maps.ts',
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        clean: true,
    },
    resolve: {
        extensions: ['.ts', '.js'],
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
        ],
    },
    plugins: [
        new CopyPlugin({
            patterns: [
                {
                    from: 'manifest.json',
                    to: 'manifest.json',
                },
                {
                    from: 'data',
                    to: 'data',
                },
            ],
        }),
    ],
    optimization: {
        minimize: false, // Keep code readable for Chrome store review
    },
    devtool: 'cheap-module-source-map', // Chrome extension compatible source maps
};

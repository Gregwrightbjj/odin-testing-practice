export default {
    // This preset decides which parts of the code need to be translated.
    // "current" targets the version of Node you're using for this test run.
    presets: [["@babel/preset-env", { targets: { node: "current" } }]],
};
import "../src/index.css";

/** @type {import('@storybook/react').Preview} */
const preview = {
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "paper",
      values: [
        { name: "paper", value: "#FAFAF7" },
        { name: "paper-100", value: "#F2F0EA" },
        { name: "ink", value: "#0E0E0E" },
      ],
    },
    controls: { expanded: true },
  },
};

export default preview;

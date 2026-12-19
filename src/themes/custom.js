import { darkThemeId } from "../constants/themeIds";

const buttonBackgroundColor = "#1f120e";
const dark = {
  author: "CustomVolcanoTheme",
  themeId: darkThemeId,
  borderStyle: "solid",
  buttonColorMain: buttonBackgroundColor,
  borderColor: "#5c2314",
  currentTemperatureColor: "#ffb703",
  targetTemperatureColor: "#ff5400",
  buttonActive: {
    color: "#ff5400",
    backgroundColor: "#2e150c",
    borderColor: "#ff5400",
  },
  plusMinusButtons: {
    backgroundColor: buttonBackgroundColor,
    color: "#ff9e00",
    borderColor: "#7a2e18",
  },
  backgroundColor: "#0d0705",
  primaryFontColor: "#ffe8d6",
  iconColor: "#ff5400",
  iconTextColor: "#ff9e00",
  temperatureRange: {
    lowTemperatureColor: "#9e0000",
    highTemperatureColor: "#ffea00",
    background: "linear-gradient(315deg, #6a040f 0%, #dc2f02 45%, #ffba08 100%)",
    backgroundVertical: "linear-gradient(to top, #ffba08, #dc2f02, #6a040f)",
    rangeBoxColor: "#140906",
    rangeBoxBorderColor: "#ff5400",
    rangeBackground: undefined,
    rangeBoxBorderRadius: "0.25rem",
    rangeBoxBorderWidth: "3px",
  },
  workflowEditor: {
    accordionExpandedColor: "#8c2f16",
  },
  ToggleButtons: {
    sliderBackgroundColorOn: "#ffba08",
    sliderBackgroundColorOff: "#5c2314",
    sliderBorderColorOn: "#ff5400",
    sliderBorderColorOff: "#3d160c",
    onBackgroundColor: "#2e150c",
    onBorderColor: "#ff5400",
    onColor: "#ffea00",
    offBackgroundColor: buttonBackgroundColor,
    offBorderColor: "#5c2314",
    offColor: "#a88b7d",
    backgroundImageOn: undefined,
    backgroundImageOff: undefined,
    backgroundBlendModeOn: "unset",
    backgroundBlendModeOff: "unset",
  },
};

export default dark;

import { darkThemeId } from "../constants/themeIds";

const buttonBackgroundColor = "#112b16";
const dark = {
  author: "CustomRastaTheme",
  themeId: darkThemeId,
  borderStyle: "solid",
  buttonColorMain: buttonBackgroundColor,
  borderColor: "#1b8a36",
  currentTemperatureColor: "#fcd116",
  targetTemperatureColor: "#e62020",
  buttonActive: {
    color: "#fcd116",
    backgroundColor: "#420b0b",
    borderColor: "#e62020",
  },
  plusMinusButtons: {
    backgroundColor: buttonBackgroundColor,
    color: "#fcd116",
    borderColor: "#25a844",
  },
  backgroundColor: "#08170b",
  primaryFontColor: "#fff8d6",
  iconColor: "#25a844",
  iconTextColor: "#fcd116",
  temperatureRange: {
    lowTemperatureColor: "#1b8a36",
    highTemperatureColor: "#e62020",
    background: "linear-gradient(315deg, #1b8a36 0%, #fcd116 50%, #e62020 100%)",
    backgroundVertical: "linear-gradient(to top, #e62020, #fcd116, #1b8a36)",
    rangeBoxColor: "#0c2110",
    rangeBoxBorderColor: "#fcd116",
    rangeBackground: undefined,
    rangeBoxBorderRadius: "0.25rem",
    rangeBoxBorderWidth: "3px",
  },
  workflowEditor: {
    accordionExpandedColor: "#1b8a36",
  },
  ToggleButtons: {
    sliderBackgroundColorOn: "#fcd116",
    sliderBackgroundColorOff: "#1b8a36",
    sliderBorderColorOn: "#e62020",
    sliderBorderColorOff: "#0f4d1e",
    onBackgroundColor: "#420b0b",
    onBorderColor: "#e62020",
    onColor: "#fcd116",
    offBackgroundColor: buttonBackgroundColor,
    offBorderColor: "#1b8a36",
    offColor: "#a3d9b1",
    backgroundImageOn: "linear-gradient(90deg, #1b8a36 0%, #fcd116 50%, #e62020 100%)",
    backgroundImageOff: undefined,
    backgroundBlendModeOn: "soft-light",
    backgroundBlendModeOff: "unset",
  },
};

export default dark;

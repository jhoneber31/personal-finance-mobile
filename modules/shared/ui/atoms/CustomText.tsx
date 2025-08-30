import { Text, TextProps } from "react-native";

interface CustomTextProps extends TextProps {
  title: string;
  fontWeight?: "regular" | "medium" | "bold";
}

const CustomText = ({ title, fontWeight = "regular", ...props }: CustomTextProps) => {

  const fontText = {
    "regular": "font-robotoRegular",
    "medium": "font-robotoMedium",
    "bold": "font-robotoBold",
  }[fontWeight];

  return (
    <Text
      {...props}
      adjustsFontSizeToFit
      className={`${fontText} ${props.className}`}
    >
      {title}
    </Text>
  );
};

export default CustomText;

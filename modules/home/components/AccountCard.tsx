import CustomText from "@/modules/shared/ui/atoms/CustomText";
import { LinearGradient } from "expo-linear-gradient";
import { ColorValue, View, useWindowDimensions } from "react-native";

interface IAccountCardProps {
  name: string;
  balance: number;
  icon: string;
  background: string[];
}

const AccountCard = ({
  name,
  balance,
  icon,
  background,
}: IAccountCardProps) => {
  const width = useWindowDimensions().width;

  return (
    <View
      className="rounded-2xl bg-white p-6 shadow-md mr-5 items-center flex-row"
      style={{ width: width * 0.7 }}
    >
      <LinearGradient
        colors={[...background] as [ColorValue, ColorValue, ...ColorValue[]]}
        start={[0, 0]}
        className="items-center justify-center mr-4"
        style={{ borderRadius: 12, width: 44, height: 44 }}
      >
        <CustomText className="text-2xl" title={icon} />
      </LinearGradient>
      <View>
        <CustomText
          title={name}
          className="text-dark-slate text-xl"
          fontWeight="regular"
        />
        <CustomText
          title={`S/. ${balance}`}
          className="text-dark-slate text-2xl"
          fontWeight="bold"
        />
      </View>
    </View>
  );
};

export default AccountCard;

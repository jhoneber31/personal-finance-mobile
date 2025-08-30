import CustomText from "@/modules/shared/ui/atoms/CustomText";
import { View } from "react-native";

const TotalBalance = () => {
  return (
    <View className="my-7 bg-white rounded-[20px] shadow-md p-6">
      <CustomText
        title="Balance Total"
        className="text-2xl text-cool-gray"
        fontWeight="medium"
      />
      <CustomText
        numberOfLines={1}
        title="S/. 40,000,580.50"
        className="text-6xl text-dark-slate mt-3 mb-5"
        fontWeight="bold"
      />
      <CustomText
        title="↗️ +S/. 320.00 este mes"
        className="text-xl text-esmerald"
        fontWeight="medium"
      />
    </View>
  );
};

export default TotalBalance;

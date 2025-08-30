import CustomText from "@/modules/shared/ui/atoms/CustomText";
import { View, Text } from "react-native";

interface ITransactionCardProps {
  title: string;
  icon: string;
  amount: number;
  date: string;
  type: string;
}

const TransactionCard = ({
  title,
  icon,
  amount,
  date,
  type,
}: ITransactionCardProps) => {
  return (
    <View className="rounded-2xl bg-white p-6 shadow-md mr-5 items-center flex-row w-full mb-5">
      <View
        className="items-center justify-center mr-4 bg-esmerald"
        style={{ borderRadius: 12, width: 44, height: 44 }}
      >
        <CustomText className="text-2xl" title={icon} />
      </View>
      <View className="max-w-[180px]">
        <CustomText
          title={title}
          numberOfLines={3}
          className="text-dark-slate text-xl"
          fontWeight="medium"
        />
        <CustomText
          title={date}
          className="text-cool-gray text-lg"
          fontWeight="regular"
        />
      </View>
      <CustomText
        title={`${type === "income" ? "+" : "-"} S/. ${amount}`}
        className={`text-xl ml-auto ${type === "income" ? "text-esmerald" : "text-red-500"}`}
        fontWeight="bold"
      />
    </View>
  );
};

export default TransactionCard;

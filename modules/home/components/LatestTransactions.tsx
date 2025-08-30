import CustomText from "@/modules/shared/ui/atoms/CustomText";
import { Link } from "expo-router";
import { View, Text, FlatList } from "react-native";
import TransactionCard from "./TransactionCard";
import { MOCK_TRANSACTIONS } from "@/modules/shared/constants";

const LatestTransactions = () => {
  return (
    <View className="mb-7">
      <View className="flex-row items-end justify-between">
        <CustomText
          title="Transacciones Recientes"
          fontWeight="bold"
          className="text-dark-slate text-3xl"
        />
        <Link href="/" asChild>
          <CustomText
            title="Ver más"
            fontWeight="medium"
            className="text-sky-blue text-xl"
          />
        </Link>
      </View>
      <FlatList
        data={MOCK_TRANSACTIONS}
        className="py-5 gap-7"
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TransactionCard
            title={item.title}
            icon={item.icon}
            amount={item.amount}
            date={item.date}
            type={item.type}
          />
        )}
      />
    </View>
  );
};

export default LatestTransactions;

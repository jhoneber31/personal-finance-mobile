import { MOCK_ACCOUNTS } from "@/modules/shared/constants";
import CustomText from "@/modules/shared/ui/atoms/CustomText";
import { FlatList, View } from "react-native";
import AccountCard from "./AccountCard";

const AccountBalance = () => {
  return (
    <View className="mb-7">
      <CustomText
        title="Saldo en cuentas"
        fontWeight="bold"
        className="text-dark-slate text-3xl"
      />
      <FlatList
        data={MOCK_ACCOUNTS}
        className="py-5"
        showsHorizontalScrollIndicator={false}
        horizontal
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <AccountCard
            name={item.name}
            balance={item.balance}
            icon={item.icon}
            background={item.background}
          />
        )}
      />
    </View>
  );
};

export default AccountBalance;

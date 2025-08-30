import { LinearGradient } from "expo-linear-gradient";
import CustomText from "@/modules/shared/ui/atoms/CustomText";

const HeaderHome = () => {
  return (
    <LinearGradient
      colors={["#4facfe", "#00f2fe"]}
      start={[0, 0]}
      end={[1, 0]}
      className="px-5 pt-24 pb-14 w-full"
      style={{
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
      }}
    >
      <CustomText
        title="¡Hola, Jhon! 👋"
        fontWeight="bold"
        className="text-4xl mb-2 text-white"
      />
      <CustomText title="Así van tus finanzas hoy" className="text-2xl text-white" />
    </LinearGradient>
  );
};

export default HeaderHome;

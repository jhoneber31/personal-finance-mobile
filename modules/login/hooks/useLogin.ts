import { GoogleSignin } from "@react-native-google-signin/google-signin";
export const useLogin = () => {
  const googleLogin = async () => {
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    return userInfo;
  };

  const googleSignIn = async () => {
    try {
      const userInfo = await googleLogin();
      const { idToken, user } = userInfo.data ?? {};
      console.log({ idToken });
      // Handle successful login
    } catch (error) {
      // Handle login error
      console.log("Login failed:", error);
    }
  };

  return {
    googleSignIn,
  };
};

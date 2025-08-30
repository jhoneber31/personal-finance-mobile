import { useLogin } from '@/modules/login/hooks/useLogin'
import { View, Text } from 'react-native'

const LoginScreen = () => {

  const { googleSignIn } = useLogin();

  return (
    <View>
      <Text>LoginScreen</Text>
    </View>
  )
}

export default LoginScreen
import LoginForm from '@/components/authentication/LoginForm/LoginForm';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'Login | Infotecsourz',
  description: '$20 Free Credit Photo Retouching App',
};

const Login = () => (
  <AuthLayout>
    <LoginForm />
  </AuthLayout>
);

export default Login;

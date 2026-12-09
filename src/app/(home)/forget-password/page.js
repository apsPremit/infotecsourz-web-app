import ResetForm from '@/components/authentication/ResetForm/ResetForm';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'Forgot password | Infotecsourz',
  description: '$20 Free Credit Photo Retouching App',
};

const PasswordReset = () => (
  <AuthLayout>
    <ResetForm />
  </AuthLayout>
);

export default PasswordReset;

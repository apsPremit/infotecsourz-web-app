import NewPasswordForm from '@/components/authentication/NewPasswordForm/NewPasswordForm';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'New password | Infotecsourz',
  description: '$20 Free Credit Photo Retouching App',
};

const NewPassword = () => (
  <AuthLayout>
    <NewPasswordForm />
  </AuthLayout>
);

export default NewPassword;

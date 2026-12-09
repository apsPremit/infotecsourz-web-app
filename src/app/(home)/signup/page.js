import SignUpForm from '@/components/authentication/SignUpForm/SignupForm';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'Signup | Infotecsourz',
  description: '$20 Free Credit Photo Retouching App',
};

const SignUp = () => (
  <AuthLayout>
    <SignUpForm />
  </AuthLayout>
);

export default SignUp;

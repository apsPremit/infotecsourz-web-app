import OtpVerifyForm from '@/components/authentication/OtpVerifyForm/OtpVerifyForm';
import AuthLayout from '@/components/authentication/AuthLayout';

export const metadata = {
  title: 'Verify OTP | Infotecsourz',
  description: '$20 Free Credit Photo Retouching App',
};

const VerifyOtp = () => (
  <AuthLayout>
    <OtpVerifyForm />
  </AuthLayout>
);

export default VerifyOtp;

'use client';
import { AiOutlineCamera } from 'react-icons/ai';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import defaultProfileImage from '../../../../../public/images/others/profile.png';
import toast, { Toaster } from 'react-hot-toast';
import {
  useUpdateProfileImageMutation,
  useUpdateProfileMutation,
} from '@/redux/services/userApi';
import { useAuth } from '@/context/AuthProvider';
import { useDispatch, useSelector } from 'react-redux';
import { setProfileImage } from '@/redux/features/profileImageSlice';
import { ImSpinner3 } from 'react-icons/im';
import PasswordChangeForm from '../PasswordChangeForm/PasswordChangeForm';

const inputClass =
  'w-full rounded-lg border border-shadow px-3 py-2.5 text-sm outline-0 focus:border-main disabled:bg-gray-50 disabled:text-gray-500';

const Field = ({ label, hint, children }) => (
  <label className='block'>
    <span className='mb-1.5 block text-sm font-semibold'>{label}</span>
    {children}
    {hint && <span className='mt-1 block text-xs text-gray-500'>{hint}</span>}
  </label>
);

const ProfileEditForm = () => {
  const { userData } = useAuth();
  const img = useSelector((state) => state.profileImage?.img);
  const dispatch = useDispatch();
  const [updateProfileImage, { isLoading }] = useUpdateProfileImageMutation();
  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();

  const { name, email, country, phone } = userData || {};
  const imgSrc = img
    ? `${img}?t=${new Date().getTime()}`
    : userData?.photo || defaultProfileImage;
  const { register, handleSubmit } = useForm();

  const updateProfilePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profile-image', file);

    try {
      const response = await updateProfileImage({
        userId: userData?.id,
        data: formData,
      }).unwrap();
      const url = response?.data?.url;
      dispatch(setProfileImage(url));
      toast.success('profile image updated');
    } catch (error) {
      console.log(error);
      toast.error('Could not upload the photo');
    }
  };

  const onSubmit = async (data) => {
    const updateData = {
      name: data?.name || name,
      email: email,
      country: data?.country || country,
      phone: data?.phone || phone,
    };

    try {
      await updateProfile({ userId: userData?.id, data: updateData }).unwrap();
      toast.success('profile updated');
    } catch (error) {
      toast.error(error?.data?.message || 'something went wrong');
    }
  };

  return (
    <div className='mx-auto max-w-3xl'>
      <Link
        href='/dashboard/profile'
        className='text-sm font-semibold text-main hover:underline'
      >
        ← Back to profile
      </Link>

      <div className='mt-3 overflow-hidden rounded-xl bg-white'>
        <div className='h-24 bg-gradient-to-r from-[#1a1060] via-[#4318E3] to-[#7551ff]' />
        <div className='flex flex-wrap items-end gap-4 px-6 pb-6'>
          <label
            htmlFor='changeProfileImage'
            className='relative -mt-12 block h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-full border-4 border-white bg-gray-100'
          >
            <Image
              src={imgSrc}
              height={96}
              width={96}
              alt='profile photo'
              className='h-full w-full object-cover'
            />
            <span className='absolute inset-x-0 bottom-0 flex justify-center bg-black/50 py-1 text-lg text-white'>
              {isLoading ? (
                <ImSpinner3 className='animate-spin' />
              ) : (
                <AiOutlineCamera />
              )}
            </span>
            <input
              disabled={isLoading}
              onChange={updateProfilePhoto}
              id='changeProfileImage'
              type='file'
              accept='image/*'
              className='hidden'
            />
          </label>
          <div>
            <h1 className='text-xl font-bold'>Edit profile</h1>
            <p className='text-sm text-gray-500'>
              Click your photo to change it.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mt-5 rounded-xl bg-white p-6'
      >
        <h2 className='mb-4 text-lg font-bold'>Contact information</h2>
        <div className='grid gap-4 md:grid-cols-2'>
          <Field label='Full name'>
            <input
              defaultValue={name}
              {...register('name')}
              type='text'
              className={inputClass}
            />
          </Field>
          <Field label='Email address' hint='Your email cannot be changed.'>
            <input
              readOnly
              disabled
              defaultValue={email}
              {...register('email')}
              type='email'
              className={inputClass}
            />
          </Field>
          <Field label='Country'>
            <input
              defaultValue={country}
              {...register('country')}
              type='text'
              className={inputClass}
            />
          </Field>
          <Field label='Phone'>
            <input
              defaultValue={phone}
              {...register('phone')}
              type='text'
              className={inputClass}
            />
          </Field>
        </div>

        <div className='mt-6 flex justify-end gap-3 border-t border-gray-100 pt-5'>
          <Link
            href='/dashboard/profile'
            className='rounded-lg border border-shadow px-5 py-2.5 text-sm font-semibold hover:bg-gray-50'
          >
            Cancel
          </Link>
          <button
            type='submit'
            disabled={isSaving}
            className='rounded-lg bg-main px-6 py-2.5 text-sm font-semibold text-white hover:bg-mainHover disabled:bg-gray-300'
          >
            {isSaving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>

      <div className='mt-5'>
        <PasswordChangeForm />
      </div>

      <Toaster />
    </div>
  );
};

export default ProfileEditForm;

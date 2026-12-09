'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import moment from 'moment';
import { useSession } from 'next-auth/react';
import toast, { Toaster } from 'react-hot-toast';
import { ImSpinner2 } from 'react-icons/im';
import { useAuth } from '@/context/AuthProvider';
import {
  useCreateTicketMutation,
  useGetAllTicketQuery,
} from '@/redux/services/supportApi';
import { useGetOrdersQuery } from '@/redux/services/orderApi';
import StatusPill from '@/components/dashboard/ui/StatusPill';

const TOPICS = [
  'Order problem',
  'Revision request',
  'Billing or plan',
  'Credits',
  'Something else',
];

const field =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-main focus:ring-2 focus:ring-[#f1edff]';
const label = 'mb-1.5 block text-xs font-semibold text-gray-700';

const InfoCard = ({ mark, title, text }) => (
  <div className='rounded-xl border border-shadow bg-white p-5 text-center'>
    <div className='mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1edff] text-lg text-main'>
      {mark}
    </div>
    <b className='block text-sm'>{title}</b>
    <small className='mt-1 block text-xs leading-relaxed text-gray-500'>
      {text}
    </small>
  </div>
);

const SupportForm = () => {
  const { userData } = useAuth();
  const session = useSession();
  const userId = session?.data?.user?.userId;
  const [createSupport, { isLoading }] = useCreateTicketMutation();
  const { data: ticketData } = useGetAllTicketQuery(userId, { skip: !userId });
  const { data: orderData } = useGetOrdersQuery(userId, { skip: !userId });
  const tickets = ticketData?.data || [];
  const orders = orderData?.data || [];
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const ready = subject.trim() && message.trim();

  const sendMessage = async (e) => {
    e.preventDefault();
    const form = e.target;
    const topic = form.topic.value;
    const orderId = form.order.value;

    // The ticket only has a subject and a description, so the topic and the
    // order number are written into them.
    const messageData = {
      user_id: userId,
      subject: `[${topic}] ${subject.trim()}`,
      description: orderId
        ? `Order: #${orderId}\n\n${message.trim()}`
        : message.trim(),
      phone: form.phone.value,
      email: form.email.value,
    };

    try {
      await createSupport(messageData).unwrap();
      toast.success('Ticket has been created!');
      form.reset();
      setSubject('');
      setMessage('');
    } catch (error) {
      toast.error(error.data?.message || 'something went wrong');
    }
  };

  return (
    <section className='lg:px-10'>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        <InfoCard
          mark='✉'
          title='Reply by email'
          text='We answer at the email address you give below.'
        />
        <InfoCard
          mark='◷'
          title='24/7 support'
          text='Our team is here for you any time.'
        />
        <InfoCard
          mark='#'
          title='Add your order number'
          text='It helps us find your order straight away.'
        />
      </div>

      <div className='mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.4fr_1fr]'>
        <form
          onSubmit={sendMessage}
          className='rounded-xl border border-shadow bg-white p-6'
        >
          <h3 className='mb-4 font-semibold'>Send us a message</h3>
          <div className='grid gap-4 sm:grid-cols-2'>
            <div>
              <label className={label} htmlFor='topic'>
                What is this about?
              </label>
              <select id='topic' name='topic' className={field}>
                {TOPICS.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor='order'>
                Which order? (optional)
              </label>
              <select id='order' name='order' className={field}>
                <option value=''>Not about a specific order</option>
                {orders.map((order) => (
                  <option key={order.id} value={order.id}>
                    #{order.id} · {order.order_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor='email'>
                Your email
              </label>
              <input
                id='email'
                name='email'
                type='email'
                required
                defaultValue={userData?.email || ''}
                key={userData?.email || 'email'}
                placeholder='you@example.com'
                className={field}
              />
            </div>
            <div>
              <label className={label} htmlFor='phone'>
                Phone
              </label>
              <input
                id='phone'
                name='phone'
                type='tel'
                required
                defaultValue={userData?.phone || ''}
                key={userData?.phone || 'phone'}
                placeholder='+1 555 0100'
                className={field}
              />
            </div>
          </div>
          <div className='mt-4'>
            <label className={label} htmlFor='subject'>
              Subject
            </label>
            <input
              id='subject'
              name='subject'
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder='Short summary of the problem'
              className={field}
            />
          </div>
          <div className='mt-4'>
            <label className={label} htmlFor='message'>
              Message
            </label>
            <textarea
              id='message'
              name='message'
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder='Tell us what happened and what you expected. The more detail, the faster we can help.'
              className={field}
            />
          </div>
          <div className='mt-5 flex flex-wrap items-center gap-4'>
            <button
              type='submit'
              disabled={!ready || isLoading}
              className='flex items-center gap-2 rounded-lg bg-main px-5 py-2.5 text-sm font-semibold text-white hover:bg-mainHover disabled:cursor-not-allowed disabled:bg-gray-300'
            >
              {isLoading && <ImSpinner2 className='animate-spin' />}
              Create ticket
            </button>
            {!ready && (
              <span className='text-xs text-gray-500'>
                Add a subject and message to send
              </span>
            )}
          </div>
        </form>

        <div className='grid gap-5'>
          <div className='rounded-xl border border-shadow bg-white p-6'>
            <h3 className='font-semibold'>Your recent requests</h3>
            {tickets.length === 0 ? (
              <p className='mt-3 text-sm text-gray-500'>
                You have not sent any requests yet.
              </p>
            ) : (
              <ul className='mt-2'>
                {tickets.slice(0, 5).map((ticket) => (
                  <li
                    key={ticket.id}
                    className='flex items-center justify-between gap-3 border-b border-gray-100 py-3 last:border-0'
                  >
                    <span className='min-w-0'>
                      <b className='block truncate text-sm'>{ticket.subject}</b>
                      <small className='text-xs text-gray-500'>
                        {moment(ticket.createdAt).format('D MMM YYYY')}
                      </small>
                    </span>
                    <StatusPill status={ticket.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className='rounded-xl border border-shadow bg-white p-6'>
            <h3 className='font-semibold'>Quick answers</h3>
            <div className='mt-3 grid gap-2 text-sm font-semibold text-main'>
              <Link href='/dashboard/faq'>How long does an order take?</Link>
              <Link href='/dashboard/faq'>How do I ask for a revision?</Link>
              <Link href='/dashboard/faq'>How do credits work?</Link>
            </div>
          </div>
        </div>
      </div>
      <Toaster position='top-center' reverseOrder={false} />
    </section>
  );
};

export default SupportForm;

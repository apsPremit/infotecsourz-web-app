// Live checklist for the password rule: 8+ chars, uppercase, number, special.
const PasswordRules = ({ value = '' }) => {
  const checks = [
    ['8+ characters', value.length >= 8],
    ['One uppercase letter', /[A-Z]/.test(value)],
    ['One number', /[0-9]/.test(value)],
    ['One special character', /[^A-Za-z0-9]/.test(value)],
  ];
  const passed = checks.filter(([, ok]) => ok).length;
  const bar =
    passed < 3 ? 'bg-red-600' : passed === 3 ? 'bg-amber-500' : 'bg-green-600';

  return (
    <div className='mt-2.5'>
      <div className='h-[5px] overflow-hidden rounded bg-[#ece9f7]'>
        <div
          className={`h-full transition-all ${bar}`}
          style={{ width: `${passed * 25}%` }}
        />
      </div>
      <ul className='mt-2 grid grid-cols-2 gap-x-2.5 gap-y-1 text-xs'>
        {checks.map(([label, ok]) => (
          <li key={label} className={ok ? 'text-green-600' : 'text-[#6b6880]'}>
            {ok ? '✓' : '○'} {label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PasswordRules;

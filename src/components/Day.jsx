import Button from './Button';

export default function Day({ weekDay, dateDay }) {
	const today = 9;
	const isToday = dateDay == today;
	const isBefore = dateDay < today;
	const isAfter = dateDay > today;
	const isDone = true;

	return (
		<Button
			className={` min-w-20 flex-1 py-4 text-center rounded-xl
      ${isToday ? 'border-2 bg-day-active-bg text-text-sub' : ''}
      ${isToday && isDone ? 'bg-accent text-text-main' : ''}
      ${isBefore ? 'bg-day-active-bg text-text-sub' : ''}
      ${isBefore && isDone ? 'bg-accent text-text-main' : ''}
      ${isAfter ? 'bg-day-disabled-bg text-day-disabled-text' : ''}
      `}
		>
			<p>{weekDay}</p>
			<p>{dateDay}</p>
		</Button>
	);
}

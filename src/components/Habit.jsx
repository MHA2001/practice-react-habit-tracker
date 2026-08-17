import Day from './Day';
import { useHabits } from '../hooks/useHabits';

export default function Habit({ title, streak, id, weekDays, createdAt, doneDays }) {

	const { removeHabit } = useHabits();

	function handleDeleteHabit(event) {
		const habitId = event.target
			.closest('article')
			.getAttribute('data-habitID');
		removeHabit(habitId);
	}

	return (
		<article
			data-habitId={id}
			className='bg-foreground p-lg rounded-lg space-y-base'
		>
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-base'>
					<h2 className='font-medium text-lg'>{title}</h2>
					<div>
						<span>🔥</span>
						<span className='text-streak'>{streak}</span>
					</div>
				</div>
				<button
					type='button'
					onClick={handleDeleteHabit}
					aria-label={`Delete ${title} habit`}
					className='px-2 py-1 rounded-sm text-danger font-bold cursor-pointer hover:bg-danger hover:text-white'
				>
					Delete
				</button>
			</div>
			<div className='flex gap-sm overflow-x-auto snap-x '>
				{weekDays &&
					weekDays.map((value,) => (
						<Day
							key={value.date.toISOString()}
							name={value.name}
							number={value.number}
							dayDate={value.date}
							dayStart={createdAt}
							isDone={doneDays.includes(value.date.toDateString())}
							habitId={id}
						/>
					))}
			</div>
		</article>
	);
}

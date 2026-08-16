import Day from './Day';
import { useHabits } from '../hooks/useHabits';

export default function Habit({ title, streak, id }) {
	//this object must get created form dateRange
	const dateRangeObject = [
		['Mon', 6],
		['Tue', 7],
		['Wed', 8],
		['Thu', 9],
		['Fri', 10],
		['Sat', 11],
		['Sun', 12],
	];

	const { removeHabit } = useHabits()

	function handleDeleteHabit(event){
		const habitId = event.target.closest('article').getAttribute('data-habitID')
		removeHabit(habitId)
	}

	return (
		<article data-habitId={id} className='bg-foreground p-lg rounded-lg space-y-base'>
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-base'>
					<h2 className='font-medium text-lg'>{title}</h2>
					<div>
						<span>🔥</span>
						<span className='text-streak'>{streak}</span>
					</div>
				</div>
				<button type='button' onClick={handleDeleteHabit} aria-label={`Delete ${title} habit`}  className='text-danger font-bold cursor-pointer hover:text-red-600'>
					Delete
				</button>
			</div>
			<div className='flex gap-sm overflow-x-auto snap-x '>
				{dateRangeObject.map((value, index) => (
					<Day key={index} weekDay={value[0]} dateDay={value[1]} />
				))}
			</div>
		</article>
	);
}

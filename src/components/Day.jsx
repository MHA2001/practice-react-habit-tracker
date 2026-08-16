import { useHabits } from '../hooks/useHabits';
import { getDayStatus } from '../utilities/getDate';

export default function Day({ name, number, dayDate, dayStart, isDone, habitId }) {
	const { isStarted, isToday, isBefore, isAfter } = getDayStatus(dayDate, dayStart);
	const {toggleHabit} = useHabits()
	const isDisabled = !isStarted || isAfter;

	function dayStyle() {
		const activeClasses = 
			'hover:opacity-90 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-white cursor-pointer';
		const disabledClasses = 'bg-day-disabled-bg text-day-disabled-text';
		const todayClasses = 'border-2';
		const doneClasses = 'bg-accent text-text-main';
		const notDoneClasses = 'bg-day-active-bg text-text-sub';
		
		if (!isStarted || isAfter) {
			return disabledClasses;
		}

		if (isToday && isDone) {
			return `${todayClasses} ${doneClasses} ${activeClasses}`;
		}

		if (isToday) {
			return `${todayClasses}  ${notDoneClasses} ${activeClasses}`;
		}

		if (isBefore && isDone) {
			return `${doneClasses} ${activeClasses}`;
		}

		if (isBefore) {
			return `${notDoneClasses} ${activeClasses}`;
		}

		return '';
	}



	function handleClick(){
		toggleHabit(habitId, dayDate);
	}



	return (
		<button
			type='button'
			disabled={isDisabled}
			className={`min-w-20 flex-1 py-4 text-center rounded-xl ${dayStyle()}`}
			onClick={handleClick}
		>
			<p>{name}</p>
			<p>{number}</p>
		</button>
	);
}

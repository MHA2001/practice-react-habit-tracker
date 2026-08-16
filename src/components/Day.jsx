import { getDayStatus } from '../utilities/getDate';

export default function Day({ name, number, dayDate, dayStart, isDone }) {
	const { isStarted, isToday, isBefore, isAfter } = getDayStatus(dayDate, dayStart);
	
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

	return (
		<div
			className={`min-w-20 flex-1 py-4 text-center rounded-xl ${dayStyle()}`}
		>
			<p>{name}</p>
			<p>{number}</p>
		</div>
	);
}

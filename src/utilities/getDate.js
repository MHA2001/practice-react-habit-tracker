function getWeekRange(date) {
	const day = date.getDay();

	const monday = new Date(date);
	monday.setDate(date.getDate() - (day === 0 ? 6 : day - 1));

	const sunday = new Date(monday);
	sunday.setDate(monday.getDate() + 6);

	const format = (date) =>
		date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
		});

	return `${format(monday)} - ${format(sunday)}`;
}

function getWeekDays(date) {
	const dayDate = new Date(date);
	const day = dayDate.getDay();

	const monday = new Date(date);
	monday.setDate(dayDate.getDate() - (day === 0 ? 6 : day - 1));

	const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

	return days.map((dayName, index) => {
		const date = new Date(monday);
		date.setDate(monday.getDate() + index);

		return {name: dayName, number:date.getDate(), date:date};
	});
}

export default function getCWeek(date = new Date()) {
	return {
		days: getWeekDays(date),
		range: getWeekRange(date),
	};
}

function startOfDay(date) {
	const result = new Date(date);
	result.setHours(0, 0, 0, 0);
	return result;
}

export function getDayStatus(dayDate, dayStart) {
	const today = startOfDay(new Date());
	const day = startOfDay(dayDate);
	const start = startOfDay(dayStart);

	return {
		isStarted: day >= start,
		isToday: day.getTime() === today.getTime(),
		isBefore: day < today,
		isAfter: day > today,
	};
}
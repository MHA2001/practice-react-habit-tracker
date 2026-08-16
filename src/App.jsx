import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import AddHabit from './components/AddHabit';
import HabitsList from './components/HabitsList';
import { HabitContextProvider } from './context/HabitContextProvider';
import  getWeek  from './utilities/getDate';

function App() {

	const [currentDate, setCurrentDate] = useState(() => new Date());

	useEffect(() => {
		const now = new Date();
		const tomorrow = new Date(now);

		tomorrow.setHours(0, 0, 0, 0);
		tomorrow.setDate(tomorrow.getDate() + 1);
		
		const timeout = setTimeout(() => {
			setCurrentDate(new Date());
		}, tomorrow - now);

		return () => clearTimeout(timeout);
	}, [currentDate]);

	const dateRangeObject = useMemo(() => getWeek(currentDate), [currentDate]);

	return (
		<HabitContextProvider>
			<main className='bg-background min-h-screen px-16 py-8 text-text-main'>
				<Header dateRange={dateRangeObject.range} />
				<AddHabit />
				<HabitsList weekDays={dateRangeObject.days} />
			</main>
		</HabitContextProvider>
	);
}

export default App;

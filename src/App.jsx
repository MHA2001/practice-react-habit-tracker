import Header from './components/Header';
import AddHabit from './components/AddHabit';
import HabitsList from './components/HabitsList';
import {HabitContextProvider} from './context/HabitContextProvider';

function App() {
	return (
		<HabitContextProvider>
			<main className='bg-background min-h-screen px-16 py-8 text-text-main'>
				<Header />
				<AddHabit />
				<HabitsList />
			</main>
		</HabitContextProvider>
	);
}

export default App;

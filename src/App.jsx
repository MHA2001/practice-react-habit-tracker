import Header from "./components/Header";
import AddHabit from "./components/AddHabit";
import HabitsList from "./components/HabitsList";

function App() {
	return <main className="bg-background min-h-screen px-16 py-8 text-text-main">
		<Header />
		<AddHabit />
		<HabitsList />
	</main>;
}

export default App;

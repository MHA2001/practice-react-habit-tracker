import Habit from "./Habit";
import { useHabits } from "../hooks/useHabits";

	// const habits = []


 function HabitsList({ weekDays }) {
		const { habits } = useHabits();
		return (
			<section aria-label='Habits' className='mt-lg space-y-base'>
				{habits.map((habit) => (
					<Habit key={habit.id} {...habit} weekDays={weekDays} />
				))}
			</section>
		);
 };


export default HabitsList;

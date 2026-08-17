import Habit from "./Habit";
import { useHabits } from "../hooks/useHabits";


 function HabitsList({ weekDays }) {
		const { habits } = useHabits();

		if(!habits || habits.length === 0){
			return (
				<p className='text-center text-text-sub mt-40'>
					No habits yet. Add one above to get Started!
				</p>
			);
		}

		return (
			<section aria-label='Habits' className='mt-lg space-y-base'>
				{habits.map((habit) => (
					<Habit key={habit.id} {...habit} weekDays={weekDays} />
				))}
			</section>
		);
 };


export default HabitsList;

import Button from './Button';
import { useHabits } from '../hooks/useHabits';

function AddHabit() {
	const { addHabit } = useHabits();

	function handleAddHabit(e) {
		e.preventDefault();
		const form = e.target;
		const newHabitTitle = form.elements['addHabit'].value;

		const newHabit = {
			title: newHabitTitle,
			id:new Date().toISOString(),
			createdAt: new Date(),
			streak: 0,
			doneDays: [],
		};

		addHabit(newHabit)
		
		form.reset();
	}

	return (
		<form
			onSubmit={handleAddHabit}
			className='flex flex-col sm:flex-row items-center gap-base text-xl'
			id='add-new-habit'
		>
			<label htmlFor='new-habit-input' className='sr-only'>
				Add new habit
			</label>
			<input
				id='new-habit-input'
				name='addHabit'
				type='text'
				placeholder='New habit...'
				className='flex-1 px-4 py-2 rounded-lg bg-foreground focus-visible:outline-2 focus-visible:outline-white w-full'
			/>
			<Button type='submit' className='w-full sm:w-fit'>
				Add Habit
			</Button>
		</form>
	);
}

export default AddHabit;

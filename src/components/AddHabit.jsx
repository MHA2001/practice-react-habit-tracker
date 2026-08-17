import Button from './Button';
import { useHabits } from '../hooks/useHabits';
import { useState } from 'react';

function AddHabit() {
	const { addHabit } = useHabits();
	const [title, setTitle] = useState('');

	function handleAddHabit(e) {
		e.preventDefault();

		if(title.trim() === '') return

		const newHabit = {
			title: title,
			id: new Date().toISOString(),
			createdAt: new Date(),
			streak: 0,
			doneDays: [],
		};

		addHabit(newHabit)
		
		setTitle('')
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
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				id='new-habit-input'
				name='addHabit'
				type='text'
				placeholder='New habit...'
				className='flex-1 px-4 py-2 rounded-lg bg-foreground focus-visible:outline-2 focus-visible:outline-white w-full'
			/>
			<Button
				type='submit'
				className='w-full sm:w-fit'
				disabled={title.trim() === ''}
			>
				Add Habit
			</Button>
		</form>
	);
}

export default AddHabit;

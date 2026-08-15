import Button from "./Button";

 function AddHabit() {
	return (
		<form className='flex flex-col sm:flex-row items-center gap-base text-xl'>
			<label htmlFor='new-habit-input' className='sr-only'>
				Add new habit
			</label>
			<input
				id='new-habit-input'
				type='text'
				placeholder='New habit...'
				className='flex-1 px-4 py-2 rounded-lg bg-foreground focus-visible:outline-2 focus-visible:outline-white w-full'
			/>
			<Button type='submit' className='w-full sm:w-fit'>
				Add Habit
			</Button>
		</form>
	);
};


export default AddHabit

import Habit from "./Habit";

const habits = [
	{
		title: 'practice CSS',
		streak: '2',
	},
	{
		title: 'Play Guitar',
		streak: '11',
	},
];


 function HabitsList() {
		return <section aria-label="Habits" className="mt-lg space-y-base">
		{
			habits.map((habit,key)=><Habit key={key} {...habit} />)
		}
		</section>;
 };


export default HabitsList;

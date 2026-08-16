import { createContext, useEffect, useReducer } from 'react';

const HabitContext = createContext(null);

function habitsReducers(state, action) {
	switch (action.type) {
		case 'ADD_HABIT': {
			return [...state, action.habit];
		}
		case 'REMOVE_HABIT': {
			return state.filter((habit) => habit.id !== action.id);
		}
		case 'TOGGLE_HABIT': {
			return state.map(habit=>{
				if(habit.id === action.id){
					const isAlreadyDone = habit.doneDays.includes(action.date)
					return {
						...habit,
						doneDays: isAlreadyDone
							? habit.doneDays.filter((day) => day !== action.date)
							: [...habit.doneDays, action.date],
					};
				}
				return habit
			})
		}
		default: {
			return state;
		}
	}
}

function getInitialHabits(){
	try{
		const localData  = localStorage.getItem('habits');
		return localData ? JSON.parse(localData) : [];
	}catch(error){
		console.error('error from reading LocalStorage', error)
		return []
	}
}

export function HabitContextProvider({ children }) {

	const [habits, dispatch] = useReducer(habitsReducers, getInitialHabits());

	useEffect(()=>{
		localStorage.setItem('habits', JSON.stringify(habits))
	}, [habits])

	function addHabit(habit) {
		dispatch({ type: 'ADD_HABIT', habit });
	}

	function removeHabit(id) {
		dispatch({ type: 'REMOVE_HABIT', id: id });
	}

	function toggleHabit(id, date) {
		dispatch({ type: 'TOGGLE_HABIT', id, date: date.toDateString() });
	}

	const habitContext = {
		habits: habits,
		addHabit,
		removeHabit,
		toggleHabit,
	};

	return (
		<HabitContext.Provider value={habitContext}>
			{children}
		</HabitContext.Provider>
	);
}

export default HabitContext;

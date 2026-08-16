import { createContext, useReducer } from 'react';

const HabitContext = createContext(null);

function habitsReducers(state, action) {
	switch (action.type) {
		case 'ADD_HABIT': {
			return [...state, action.habit];
		}
		case 'REMOVE_HABIT': {
			return state.filter((habit) => habit.id !== action.id);
		}
		default: {
			return state;
		}
	}
}

export function HabitContextProvider({ children }) {
	const [habits, dispatch] = useReducer(habitsReducers, []);

	function addHabit(habit) {
		dispatch({ type: 'ADD_HABIT', habit });
	}

	function removeHabit(id) {

		dispatch({ type: 'REMOVE_HABIT', id: Number(id) });
	}

	const habitContext = {
		habits: habits,
		addHabit,
		removeHabit,
	};

	return <HabitContext.Provider value={habitContext}>{children}</HabitContext.Provider>;
}


export default HabitContext;

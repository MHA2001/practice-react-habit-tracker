import { useContext } from "react";
import HabitContext from "../context/HabitContextProvider";

export function useHabits() {
	const context = useContext(HabitContext);
	if (!context) {
		throw new Error('useHabits must be used within a HabitContextProvider');
	}
	return context;
}

import { useEffect, useState } from "react";

export default function useLocalStorage(key: string, initialValue: any) {
	const [storeValue, setStoreValue] = useState(() => {
		try {
			//read from localStorage
			const value = localStorage.getItem(key);

			//If a value exists in localStorage, it should be parsed (assume JSON) and used as the initial state.
			if (value) {
				return JSON.parse(value);
			} else {
				// If no value exists initialValue should be used.
				return initialValue;
			}
		} catch (error) {
			//handle Errors
			console.log(error);
			// if parsing fails, initialValue should be used.
			return initialValue;
		}
	});

	//When the Key or the storevalue changes the useEffect run again
	useEffect(() => {
		try {
			localStorage.setItem(key, JSON.stringify(storeValue));
		} catch (error) {
			console.log(error);
		}
	}, [key, storeValue]);

	return [storeValue, setStoreValue];
}

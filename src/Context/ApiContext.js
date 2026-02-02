import React, { createContext } from "react";

export const APIContext = createContext({});

const ApiProvider = ({ children }) => {
	const contextValue = {};

	return (
		<APIContext.Provider value={contextValue}>
			{children}
		</APIContext.Provider>
	);
};

export default ApiProvider;

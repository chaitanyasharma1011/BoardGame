import React, { useState } from "react";

const paths: string[] = ["a,b,c,d,e,g", "a,d,f,e,r", "b,t,y,a,r"];

type Tree = {
	[key: string]: Tree;
};

const buildTree = (paths: string[]): Tree => {
	const root: Tree = {};
	for (const path of paths) {
		let current: Tree = root;
		const files: string[] = path.split(",");
		for (const file of files) {
			if (!current[file]) current[file] = {};
			current = current[file];
		}
	}
	return root;
};

const rootTree: Tree = buildTree(paths);

const App = () => {
	const [selectedPath, setSelectedPath] = useState<string[]>([]);
	return <h2>App</h2>;
};

export default App;

'use client';
import { FunctionComponent, useEffect, useState } from "react";

interface FloatingButtonProps extends React.HTMLAttributes<HTMLButtonElement>  {
	icon?: React.ReactNode;
	iconAlign?: 'top' | 'left' | 'bottom' | 'right';
	children?: React.ReactNode;
}

const FloatingButton: FunctionComponent<FloatingButtonProps> = ({ children, className, icon, iconAlign = 'left' }) => {
	const [iconClass, setIconClass] = useState('');

	useEffect(() => {
		const alignments = {
			'top': 'flex-col',
			'left': 'flex-row',
			'bottom': 'flex-col-reverse',
			'right': 'flex-row-reverse',
		}
		setIconClass(alignments[iconAlign])
	}, [iconAlign])

	return (<button className={`${iconClass} ${className} cursor-pointer text-foreground px-4 py-2 rounded-md flex justify-center align-center`}>
		<div className="flex justify-center items-center px-2">{icon}</div>
		{children}
	</button>);
}

export default FloatingButton;
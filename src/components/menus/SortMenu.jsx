import { M3eIconButton } from "@m3e/react/icon-button";
import {
	M3eMenu,
	M3eMenuItemGroup,
	M3eMenuItemRadio,
	M3eMenuTrigger,
} from "@m3e/react/menu";
import { M3eTooltip } from "@m3e/react/tooltip";

import { Sort } from "@nine-thirty-five/material-symbols-react/rounded";

export default function SortMenu({ id, sortBy, onSortChange }) {
	const handleSortSelect = (criteria) => {
		onSortChange(criteria);
	};

	const buttonId = `${id}-sort-button`;
	const menuId = `${id}-sort-menu`;

	return (
		<>
			<M3eIconButton id={buttonId} variant="tonal" width="wide">
				<M3eMenuTrigger htmlFor={menuId} />
				<Sort size={24} />
			</M3eIconButton>
			<M3eTooltip htmlFor={buttonId}>Sort Repositories</M3eTooltip>
			<M3eMenu id={menuId} variant="vibrant">
				<M3eMenuItemGroup>
					<M3eMenuItemRadio
						checked={sortBy === "updated"}
						onClick={() => handleSortSelect("updated")}
					>
						Last Updated
					</M3eMenuItemRadio>
					<M3eMenuItemRadio
						checked={sortBy === "stars"}
						onClick={() => handleSortSelect("stars")}
					>
						Stars
					</M3eMenuItemRadio>
					<M3eMenuItemRadio
						checked={sortBy === "name"}
						onClick={() => handleSortSelect("name")}
					>
						Name (A-Z)
					</M3eMenuItemRadio>
				</M3eMenuItemGroup>
			</M3eMenu>
		</>
	);
}

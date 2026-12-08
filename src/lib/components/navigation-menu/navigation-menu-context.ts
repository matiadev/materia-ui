import { createContext } from 'svelte';

export interface NavContextValue {
	readonly openId: string | null;
	setOpenId: (id: string | null) => void;
}

const fallbackNavContext: NavContextValue = {
	openId: null,
	setOpenId: () => {}
};

const [readNav, writeNav, hasNav] = createContext<NavContextValue>();
const [readItemId, writeItemId, hasItemId] = createContext<() => string>();

export function setNavContext(value: NavContextValue) {
	writeNav(value);
}

export function getNavContext(): NavContextValue {
	return hasNav() ? readNav() : fallbackNavContext;
}

export function setItemIdContext(value: () => string) {
	writeItemId(value);
}

export function getItemIdContext(): () => string {
	return hasItemId() ? readItemId() : () => '';
}

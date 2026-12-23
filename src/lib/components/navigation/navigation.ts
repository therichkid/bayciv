import { Ear, House, Info, Newspaper, StepForward, UserPlus, Users } from '@lucide/svelte';
import type { Component } from 'svelte';

type NavigationViewport = 'desktop' | 'mobile';

export interface NavigationItem {
	title: string;
	path?: string;
	description?: string;
	icon?: Component;
	viewport?: NavigationViewport;
	children?: NavigationItem[];
}

export type Navigation = NavigationItem[];

export function getMainNavigation(viewport: NavigationViewport): Navigation {
	function filter(items: Navigation): Navigation {
		return items.flatMap((item) => {
			if (item.viewport && item.viewport !== viewport) return [];
			if (!item.children) return [item];

			const children = filter(item.children);
			return children.length ? [{ ...item, children }] : [];
		});
	}

	return filter(mainNavigation);
}

export function getNavigationLinkState(href: string, currentUrl: Pick<URL, 'href' | 'origin' | 'pathname'>) {
	// SvelteKit can return a relative href during SSR, even for a root-relative destination.
	const url = new URL(href, currentUrl.href);
	if (url.origin !== currentUrl.origin) return { current: false, active: false };

	const pathname = url.pathname.replace(/\/$/, '') || '/';
	const currentPath = currentUrl.pathname.replace(/\/$/, '') || '/';
	const current = currentPath === pathname;
	const active = current || (pathname !== '/' && currentPath.startsWith(`${pathname}/`));
	return { current, active };
}

const mainNavigation: Navigation = [
	{
		title: 'Startseite',
		path: '/',
		icon: House,
		viewport: 'mobile',
	},
	{
		title: 'Selbsthilfegruppen',
		icon: Users,
		path: 'shgs',
	},
	{
		title: 'Informationen',
		icon: Ear,
		children: [
			{
				title: 'Was ist ein CI?',
				path: 'was-ist-ein-ci',
				description: 'Grundlagen und Funktionsweise eines Cochlea-Implantats.',
			},
			{
				title: 'CI-Systeme',
				path: 'ci-systeme',
				description: 'Überblick über verschiedene Cochlea-Implantat-Systeme und Hersteller.',
			},
			{
				title: 'Kliniken, Rehas, Beratungsstellen',
				path: 'einrichtungen',
				description: 'Übersichtskarte mit Adressen zu Kliniken, Reha-Einrichtungen und Beratungsstellen.',
			},
		],
	},
	{
		title: 'Aktuelles',
		icon: Newspaper,
		children: [
			{
				title: 'Veranstaltungen',
				path: 'events',
				description: 'Kommende Veranstaltungen und Termine.',
			},
			{
				title: 'Neuigkeiten',
				path: 'news',
				description: 'Neuigkeiten und Nachrichten rund um das Thema Cochlea-Implantat.',
			},
			{
				title: 'Erfahrungen',
				path: 'erfahrungen',
				description: 'Erfahrungsberichte von Betroffenen.',
			},
			{
				title: 'Zahlen und Fakten',
				path: 'zahlen-fakten',
				description: 'Statistiken und wissenswerte Fakten.',
			},
			{
				title: 'HörGut',
				path: 'magazin',
				description: 'Unser Magazin rund um das Thema CI.',
			},
		],
	},
	{
		title: 'Über uns',
		icon: Info,
		children: [
			{
				title: 'Verband',
				path: 'verband',
				description: 'Informationen über unseren Verband.',
			},
			{
				title: 'Unser Team',
				path: 'unser-team',
				description: 'Lerne unser Team kennen.',
			},
			{
				title: 'Beratung',
				path: 'beratung',
				description: 'Unsere Beratungsangebote für dich.',
			},
			{
				title: 'Förderer',
				path: 'foerderer',
				description: 'Unsere Förderer und Unterstützer.',
			},
			{
				title: 'Satzung',
				path: 'satzung',
				description: 'Die Satzung unseres Verbandes.',
			},
			{
				title: 'Neutralität',
				path: 'neutralitaet',
				description: 'Unsere Grundsätze zur Unabhängigkeit und Neutralität.',
			},
			{
				title: 'Infos & Dokumente',
				path: 'infos-dokumente',
				description: 'Wichtige Informationen und Dokumente zum Download.',
			},
		],
	},
	{
		title: 'EUTB',
		icon: StepForward,
		path: 'eutb',
	},
	{
		title: 'Kontakt & Mitgliedschaft',
		icon: UserPlus,
		children: [
			{
				title: 'Kontakt',
				path: 'kontakt',
				description: 'So erreichst du uns.',
			},
			{
				title: 'Mitglied werden',
				path: 'mitglied-werden',
				description: 'Werde Mitglied im Verband.',
			},
		],
	},
];

export const footerNavigation: Navigation & { path: string }[] = [
	{
		title: 'Datenschutz',
		path: 'datenschutz',
	},
	{
		title: 'Impressum',
		path: 'impressum',
	},
	{
		title: 'Datenkontrolle',
		path: 'datenkontrolle',
	},
];

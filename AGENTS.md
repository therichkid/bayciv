# Projektvorgaben

- Verwende `pnpm` als Paketmanager, auch für die Installation von Abhängigkeiten und das Ausführen von Paket-CLIs.
- Verwende shadcn-svelte als Komponentenbibliothek. Wenn eine passende shadcn-svelte-Komponente verfügbar ist, verwende sie statt einer Eigenimplementierung. Installiere fehlende Komponenten mit der offiziellen CLI über `pnpm dlx`.
- Ändere niemals Code, der von shadcn-svelte stammt, einschließlich aller von der CLI generierten Dateien. Passe Komponenten ausschließlich an ihrer Verwendungsstelle an, etwa über Props, Snippets oder Tailwind-Klassen.
- Lass keine Leerzeilen zwischen Imports in TypeScript-Dateien und in `<script lang="ts">`-Blöcken von Svelte-Komponenten. Sortiere Imports nicht manuell; dafür ist Prettier zuständig.

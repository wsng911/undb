<script lang="ts">
  import { type Readable } from "svelte/store"
  import 分享GridView from "./share-grid-view.svelte"
  import { getTable } from "$lib/store/table.store"
  import 分享KanbanView from "./share-kanban-view.svelte"
  import 分享GalleryView from "./share-gallery-view.svelte"
  import 分享ListView from "./share-list-view.svelte"
  import 分享CalendarView from "./share-calendar-view.svelte"
  import 分享PivotView from "./share-pivot-view.svelte"

  const table = getTable()
  export let viewId: Readable<string>
  export let shareId: string

  $: view = $table.views.getViewById($viewId)
</script>

{#if view.type === "grid"}
  <分享GridView {viewId} {shareId} />
{:else if view.type === "kanban"}
  <分享KanbanView {viewId} {shareId} />
{:else if view.type === "gallery"}
  <分享GalleryView {viewId} {shareId} />
{:else if view.type === "list"}
  <分享ListView {viewId} {shareId} />
{:else if view.type === "calendar"}
  <分享CalendarView {viewId} {shareId} />
{:else if view.type === "pivot"}
  <分享PivotView {viewId} {shareId} />
{/if}

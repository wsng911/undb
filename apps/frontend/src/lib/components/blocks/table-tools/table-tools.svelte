<script lang="ts">
  import 创建RecordButton from "../create-record/create-record-button.svelte"
  import ViewFilter编辑or from "../view-filter-editor/view-filter-editor.svelte"
  import ViewColor编辑or from "../view-color-editor/view-color-editor.svelte"
  import View排序 from "../view-sort/view-sort.svelte"
  import 记录搜索 from "../search/records-search.svelte"
  import View字段 from "../view-fields/view-fields.svelte"
  import 分享ViewButton from "../share/share-view-button.svelte"
  import BulkUpdate记录Button from "../bulk-update-records/bulk-update-records-button.svelte"
  import ViewWidgetButton from "../view-widget/view-widget-button.svelte"
  import type { Readable, Writable } from "svelte/store"
  import { getIsPlayground } from "$lib/store/playground.svelte"

  export let readonly = false
  export let r: Writable<string | null>
  export let viewId: Readable<string | undefined>
  export let shareId: string | undefined

  const isPlayground = getIsPlayground()
</script>

<div class="flex items-center justify-between gap-2 border-b px-4 py-2">
  <div class="flex items-center gap-2">
    {#if !readonly}
      <创建RecordButton />
    {/if}
    <ViewFilter编辑or {readonly} {viewId} {shareId} />
    <ViewColor编辑or {readonly} {viewId} />
    <View排序 {readonly} {viewId} />
    <View字段 {readonly} {viewId} />
    <slot></slot>
  </div>

  <div class="flex items-center gap-2">
    {#if !readonly}
      <BulkUpdate记录Button {r} {viewId} />
      {#if !isPlayground}
        <分享ViewButton />
      {/if}
    {/if}
    <记录搜索 />
    <ViewWidgetButton {readonly} />
  </div>
</div>

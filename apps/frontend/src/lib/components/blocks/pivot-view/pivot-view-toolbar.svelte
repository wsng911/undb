<script lang="ts">
  import { type Readable } from "svelte/store"
  import ViewFilter编辑or from "../view-filter-editor/view-filter-editor.svelte"
  import View排序 from "../view-sort/view-sort.svelte"
  import 创建RecordButton from "../create-record/create-record-button.svelte"
  import PivotOptionButton from "./pivot-option-button.svelte"
  import type { PivotView } from "@undb/table"
  import 分享ViewButton from "../share/share-view-button.svelte"
  import View字段 from "../view-fields/view-fields.svelte"

  export let viewId: Readable<string>
  export let view: PivotView
  export let readonly: boolean = false
  export let shareId: string | undefined
</script>

<div class="flex justify-between gap-2 border-b px-2 py-2">
  <div class="flex items-center gap-2">
    {#if !readonly}
      <创建RecordButton />
    {/if}
    <ViewFilter编辑or {readonly} {viewId} />
    <View字段 {viewId} {readonly} />
    <PivotOptionButton {readonly} {view} />
  </div>
  <div class="flex items-center gap-2">
    {#if !readonly}
      <分享ViewButton />
    {/if}
  </div>
</div>

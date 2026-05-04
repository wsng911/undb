<script lang="ts">
  import ViewFilter编辑or from "../view-filter-editor/view-filter-editor.svelte"
  import ViewColor编辑or from "../view-color-editor/view-color-editor.svelte"
  import View排序 from "../view-sort/view-sort.svelte"
  import View字段 from "../view-fields/view-fields.svelte"
  import 记录搜索 from "../search/records-search.svelte"
  import ViewWidgetButton from "../view-widget/view-widget-button.svelte"
  import type { Readable } from "svelte/store"

  export let viewId: Readable<string | undefined>
</script>

<div class="flex items-center justify-between gap-2 border-b px-4 py-2">
  <div class="flex items-center gap-2">
    <ViewFilter编辑or readonly {viewId} />
    <ViewColor编辑or readonly />
    <View排序 readonly {viewId} />
    <View字段 readonly {viewId} />
    <slot></slot>
  </div>

  <div class="flex items-center gap-2">
    <记录搜索 />
    <ViewWidgetButton readonly />
  </div>
</div>

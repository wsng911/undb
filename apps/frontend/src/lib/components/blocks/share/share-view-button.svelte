<script lang="ts">
  import { page } from "$app/stores"
  import { getTable } from "$lib/store/table.store"
  import { derived } from "svelte/store"
  import 分享Button from "./share-button.svelte"

  const t = getTable()
  const viewId = derived([page, t], ([$page, $table]) => $page.params.viewId ?? $table.views.getDefaultView().id.value)
</script>

<分享Button type="view" id={$viewId} />

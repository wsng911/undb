<script lang="ts">
  import { page } from "$app/stores"
  import BaseDetail from "$lib/components/blocks/base/base-detail.svelte"
  import type { PageData } from "./$types"
  import { set分享Id } from "$lib/store/share.store.svelte"

  export let data: PageData

  $: getBaseStore = data.get分享BaseStore
  $: base = $getBaseStore.data?.baseBy分享
  $: shareId = $page.params.shareId

  $: if (shareId) {
    set分享Id(shareId)
  }
</script>

{#if base}
  <BaseDetail {base} getTableUrl={(tableId) => `/s/b/${shareId}/t/${tableId}`} />
{/if}

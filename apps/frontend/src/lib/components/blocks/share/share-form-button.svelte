<script lang="ts">
  import 分享Button from "./share-button.svelte"

  export let formId: string
</script>

<分享Button type="form" id={formId} />
